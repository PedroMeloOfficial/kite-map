# Kite map

A 2D map of kitesurfing spots in Brazil and British Columbia. Tap a spot to see:

- **Now:** 7-day forecast, best window of each day, wind direction and suggested kite size.
- **Best season:** % of rideable days per month in recent years, the season peak in hours of usable wind, and a comparison between spots.

The kite size adapts to your weight, and the ratings adapt to your level and minimum wind. Available in English and Portuguese.

Plain HTML, CSS and JavaScript: no build step, no dependencies to install and no API key.

## Run locally

JavaScript modules need a web server, so opening `index.html` directly will not work.

```sh
npm start   # serves the site at http://localhost:8000 (needs Python 3)
npm test    # runs the tests (needs Node.js 20 or newer)
```

## Project structure

```
index.html          page structure
css/style.css       styles, light and dark
assets/             icon
js/
  app.js            entry point: draws the panel and answers taps
  spots.js          the spots, with their coordinates, directions and texts
  config.js         levels, hours and years used in the calculations
  state.js          screen state and saved settings
  api.js            Open-Meteo requests
  wind.js           direction, kite size and daily rating
  history.js        compact wind history and monthly statistics
  results.js        combines data and settings for the views
  map.js            Leaflet map and pins
  i18n/             one file per language
  views/            the "Now" and "Best season" tabs
tests/              tests for the calculations and translations
```

## Contributing

Issues and pull requests are welcome.

- **Add a spot:** copy a block in `js/spots.js`; the fields are explained at the top of the file. Outside Canada, `windPoint` must be at sea, otherwise the wind is read over land. Please cite a source for directions, season and rules.
- **Add a language:** copy `js/i18n/en.js`, translate it, register it in `js/i18n/index.js` and add the texts of each spot.
- Run `npm test` before opening a pull request.

## How the numbers work

- **Rideable day:** at least 2 hours in a row, in daylight, with wind inside your range and a good direction for the beach. Only the steady wind counts; days in which just the gusts reach your minimum show as "Gusts only".
- **Season peak:** usable hours and good days of the best month in an average year. The season is that month plus its neighbours with more good days than average.
- **Kite size:** `weight (kg) × 2.2 ÷ wind (knots)`. It is an estimate; board, gusts and level change the choice.

## Limits

- Spots in Canada use Open-Meteo's best local model, down to 2.5 km. Spots in Brazil use the 9 km ECMWF IFS model. The history covers the last 2 full years. Thermal winds and mountain effects show up weak or not at all. Squamish is the extreme case, so it shows the season from a local source instead.
- Direction ranges are approximate. Always check conditions and local rules before riding.

## Credits

- Wind data: [Open-Meteo.com](https://open-meteo.com/), CC BY 4.0, free for non-commercial use.
- Map: Esri, with OpenStreetMap data, drawn with [Leaflet](https://leafletjs.com/) and [Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster).
