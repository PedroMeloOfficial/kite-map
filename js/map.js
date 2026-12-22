/* 2D map with the spot pins. Uses Leaflet, loaded in index.html. */

import { rateMonth } from './history.js';
import { t } from './i18n/index.js';
import { dayResults, selectedDay, spotMonths } from './results.js';
import { SPOTS } from './spots.js';
import { state } from './state.js';

const ESRI_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_';
const SEA = [107, 189, 209];
const LAND = [246, 241, 224];
const ROAD = [226, 217, 190];
const TILE_SIZE = 256;
const PIN_SIZE = 46;
const CLUSTER_RADIUS = 48;
const CLOSE_ZOOM = 8;

const markers = {};
let map = null;
let clusters = null;

const clamp01 = (value) => Math.max(0, Math.min(1, value));

/* The Esri base comes in greys. Here each tone becomes a solid colour: sea, land or road. */
function paintSolidColors(context) {
  const image = context.getImageData(0, 0, TILE_SIZE, TILE_SIZE);
  const px = image.data;
  for (let i = 0; i < px.length; i += 4) {
    const gray = (px[i] + px[i + 1] + px[i + 2]) / 3;
    const land = clamp01((gray - 209) / 20);
    const road = clamp01((gray - 241) / 12);
    for (let c = 0; c < 3; c++) {
      const base = SEA[c] + (LAND[c] - SEA[c]) * land;
      px[i + c] = base + (ROAD[c] - base) * road;
    }
  }
  context.putImageData(image, 0, 0);
}

function createSolidLayer() {
  const SolidLayer = L.GridLayer.extend({
    createTile({ x, y, z }, done) {
      const canvas = L.DomUtil.create('canvas', 'leaflet-tile');
      canvas.width = canvas.height = TILE_SIZE;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => {
        context.drawImage(image, 0, 0, TILE_SIZE, TILE_SIZE);
        try {
          paintSolidColors(context);
        } catch {
          /* if the browser blocks reading the pixels, keep the original grey */
        }
        done(null, canvas);
      };
      image.onerror = () => done(new Error('tile'), canvas);
      const columns = 2 ** z;
      image.src = `${ESRI_URL}Base/MapServer/tile/${z}/${y}/${((x % columns) + columns) % columns}`;
      return canvas;
    },
  });
  return new SolidLayer({ maxZoom: 16, attribution: 'Map: Esri, HERE, Garmin, © OpenStreetMap' });
}

const pinIcon = (text, classes = '', label = '') =>
  L.divIcon({
    className: '',
    iconSize: [PIN_SIZE, PIN_SIZE],
    html: `<div class="pin ${classes}">${text}</div>${label}`,
  });

function createMarker(spot, onClick) {
  const { lat, lon, name } = spot;
  const marker = L.marker([lat, lon], { title: name, alt: name, icon: pinIcon('…') })
    .bindTooltip(name, { permanent: true, direction: 'right', offset: [24, 0] })
    .on('click', onClick);
  marker.spot = spot;
  return marker;
}

export function initMap(container, onPick) {
  if (!window.L?.markerClusterGroup) {
    container.innerHTML = `<p class="map-error">${t().mapError}</p>`;
    return;
  }
  map = L.map(container, {
    zoomControl: false,
    worldCopyJump: true,
    minZoom: 1,
    maxZoom: 16,
    zoomSnap: 0.25,
    zoomDelta: 1,
  });
  L.control.zoom({ position: 'bottomleft' }).addTo(map);
  createSolidLayer().addTo(map);
  L.tileLayer(`${ESRI_URL}Reference/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 16 }).addTo(map);

  clusters = L.markerClusterGroup({
    maxClusterRadius: CLUSTER_RADIUS,
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: false,
    animate: false,
    iconCreateFunction: clusterIcon,
  }).addTo(map);
  for (const spot of SPOTS) {
    markers[spot.id] = createMarker(spot, () => onPick(spot.id));
    clusters.addLayer(markers[spot.id]);
  }
  showRegion('all');
}

/* Spots too close to each other become one pin with the count, named "Region" or "Spot +2". */
function clusterIcon(cluster) {
  const spots = cluster.getAllChildMarkers().map((marker) => marker.spot);
  const [first] = spots;
  const region = SPOTS.filter((s) => s.region === first.region);
  const isSameRegion = spots.every((s) => s.region === first.region);
  const partialName = `${first.name} +${spots.length - 1}`;
  const name = spots.length === region.length ? t().regions[first.region] : partialName;
  return pinIcon(spots.length, '', isSameRegion ? `<span class="pin-name">${name}</span>` : '');
}

export function showRegion(region) {
  if (!map) return;
  const points = SPOTS.filter((s) => region === 'all' || s.region === region).map((s) => [s.lat, s.lon]);
  map.fitBounds(L.latLngBounds(points), {
    paddingTopLeft: [40, 80],
    paddingBottomRight: [window.innerWidth < 900 ? 110 : 170, 30],
    maxZoom: 11,
  });
}

/* From the list, zoom in on the spot. From a pin, zoom only if the map is far away. */
export function focusSpot(spot, fromMap) {
  if (!map) return;
  if (!fromMap) map.setView([spot.lat, spot.lon], 12);
  else if (map.getZoom() < CLOSE_ZOOM) map.setView([spot.lat, spot.lon], 11);
}

function pinContent(spot) {
  const loading = { rating: '', text: '…' };
  if (state.tab === 'now') {
    if (!state.forecast) return loading;
    const results = dayResults(spot);
    const { rating, verdict, peak } = results[selectedDay(results)];
    return { rating, text: verdict === 'dayOver' ? '–' : Math.round(peak) };
  }
  if (spot.modelBlind) {
    return spot.season.includes(state.month + 1)
      ? { rating: 'good', text: '✓' }
      : { rating: 'bad', text: '✕' };
  }
  const months = spotMonths(spot);
  if (!months) return loading;
  const { good } = months[state.month];
  return { rating: rateMonth(good).rating, text: `${Math.round(good)}%` };
}

export function updatePins() {
  if (!map) return;
  for (const spot of SPOTS) {
    const { rating, text } = pinContent(spot);
    const isSelected = spot === state.spot;
    markers[spot.id].setIcon(pinIcon(text, `${rating} ${isSelected ? 'on' : ''}`));
    markers[spot.id].setZIndexOffset(isSelected ? 1000 : 0);
  }
  clusters.refreshClusters();
}
