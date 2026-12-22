/*
 * Map spots. To add one, copy a block and change the values.
 *
 * lat, lon      where the pin sits on the map
 * windPoint     point at sea used to read the wind (over land the reading is wrong)
 * goodDirs      good direction range, in degrees the wind comes FROM
 * badDirs       range where the wind blows away from the beach
 *               (0 north, 90 east, 180 south, 270 west)
 * season        season months according to the source, from 1 to 12
 * modelBlind    the model history is useless here; only the local season is shown
 * unconfirmed   nothing confirms that riding on the water is allowed
 * text          texts per language; season is only needed with modelBlind
 */
export const SPOTS = [
  {
    id: 'barra',
    region: 'br',
    name: 'Barra da Tijuca',
    lat: -23.0158,
    lon: -43.3053,
    windPoint: [-23.05, -43.32],
    timezone: 'America/Sao_Paulo',
    goodDirs: [55, 250],
    badDirs: [290, 45],
    season: [9, 10, 11, 12],
    source: ['Unplug Kitesurf', 'https://www.unplug-kitesurf.com/spots/barra-da-tijuca-brazil'],
    text: {
      en: {
        place: 'Pepê Beach, Rio de Janeiro',
        good: 'east is the classic; southwest often comes with swell',
        warning:
          'The afternoon wind here is partly thermal, and the model may show less than what blows on the beach.',
        tips: [
          'Busy beach: there is a set area for kites, away from swimmers.',
          'Currents and waves; lifeguards on site.',
        ],
      },
      pt: {
        place: 'Praia do Pepê, Rio de Janeiro',
        good: 'leste é o clássico; sudoeste costuma vir com ondulação',
        warning:
          'O vento da tarde aqui é em parte térmico, e o modelo pode mostrar menos do que sopra na praia.',
        tips: [
          'Praia cheia: há área certa para o kite, longe dos banhistas.',
          'Correnteza e ondas; tem salva-vidas.',
        ],
      },
    },
  },
  {
    id: 'cumbuco',
    region: 'br',
    name: 'Cumbuco',
    lat: -3.6245,
    lon: -38.731,
    windPoint: [-3.6, -38.72],
    timezone: 'America/Fortaleza',
    goodDirs: [10, 125],
    badDirs: [165, 300],
    season: [7, 8, 9, 10, 11, 12],
    source: ['IKO', 'https://www.ikointl.com/pt-br/destinos/kitesurfing-brazil/spots/cumbuco'],
    text: {
      en: {
        place: 'Caucaia, Ceará',
        good: 'easterly trade winds; early mornings often turn southeast',
        tips: ['The peak is usually from August to November.', 'About 30 km from Fortaleza.'],
      },
      pt: {
        place: 'Caucaia, Ceará',
        good: 'alísios de leste; de manhã cedo costuma virar para sudeste',
        tips: ['O auge costuma ser de agosto a novembro.', 'Fica a uns 30 km de Fortaleza.'],
      },
    },
  },
  {
    id: 'squamish',
    region: 'bc',
    name: 'Squamish',
    lat: 49.6812,
    lon: -123.1767,
    windPoint: [49.67, -123.18],
    timezone: 'America/Vancouver',
    goodDirs: [157, 265],
    badDirs: [315, 100],
    season: [5, 6, 7, 8, 9],
    modelBlind: true,
    source: [
      'MACkite',
      'https://www.mackiteboarding.com/news/kiteboarding-travel-guide-squamish-bc-canada-destinations-ep-04/',
    ],
    text: {
      en: {
        place: 'Squamish Spit, British Columbia',
        season: 'May 15 to September 15',
        good: 'south-southwest thermal, blowing up the fjord',
        warning:
          'The model cannot see the thermal wind here. In July 2025 it showed 7 to 12 knots, while the local guide describes 16 to 30 knots in summer. Check the <a href="https://www.windfinder.com/windstatistics/squamish_spit">Spit station</a> before you go.',
        tips: [
          'Advanced spot: narrow, rocky launch. Beginners only with a school and a boat.',
          'Kites have been banned from the Sp\'akw\'us Feather Park beach since 2024. Access is through Spit Island, with the <a href="https://www.exploresquamish.com/explore/wind-kite-surfing">Squamish Windsports Society</a> (boat and pass).',
        ],
      },
      pt: {
        place: 'Squamish Spit, British Columbia',
        season: 'de 15 de maio a 15 de setembro',
        good: 'térmico de sul-sudoeste, subindo o fiorde',
        warning:
          'O modelo não enxerga o vento térmico daqui. Em julho de 2025 ele mostrava de 7 a 12 nós, e o guia local fala em 16 a 30 nós no verão. Olhe a <a href="https://www.windfinder.com/windstatistics/squamish_spit">estação do Spit</a> antes de ir.',
        tips: [
          'Pico para avançados: decolagem estreita, de pedra. Iniciante, só com escola e barco.',
          'O kite é proibido na praia do Sp\'akw\'us Feather Park desde 2024. O acesso é pela Spit Island, com a <a href="https://www.exploresquamish.com/explore/wind-kite-surfing">Squamish Windsports Society</a> (barco e passe).',
        ],
      },
    },
  },
  {
    id: 'spanish',
    region: 'bc',
    name: 'Spanish Banks',
    lat: 49.2793,
    lon: -123.2335,
    windPoint: [49.3, -123.27],
    timezone: 'America/Vancouver',
    goodDirs: [250, 345],
    badDirs: [115, 235],
    source: [
      'Destination Vancouver',
      'https://destinationvancouver.com/activities/water-sports/windsurfing-kiteboarding/',
    ],
    text: {
      en: {
        place: 'Vancouver, British Columbia',
        good: 'west and northwest',
        warning: 'The wind is read over open water and may be stronger than on the beach.',
        tips: [
          'Kites are only allowed at Spanish Banks Extension, at the far west end. Check the <a href="https://vancouver.ca/parks-recreation-culture/windsurfing-skimboarding-and-standup-paddling.aspx">city rules</a> before you go.',
          'Stay at least 300 m away from swimming beaches.',
        ],
      },
      pt: {
        place: 'Vancouver, British Columbia',
        good: 'oeste e noroeste',
        warning: 'O vento é lido em mar aberto e pode ser mais forte que na praia.',
        tips: [
          'O kite só é permitido na Spanish Banks Extension, no extremo oeste. Confira a <a href="https://vancouver.ca/parks-recreation-culture/windsurfing-skimboarding-and-standup-paddling.aspx">regra da cidade</a> antes de ir.',
          'Fique a pelo menos 300 m das praias de banho.',
        ],
      },
    },
  },
  {
    id: 'garry',
    region: 'bc',
    name: 'Garry Point Park',
    lat: 49.1245,
    lon: -123.1975,
    windPoint: [49.1, -123.27],
    timezone: 'America/Vancouver',
    goodDirs: [170, 300],
    badDirs: [10, 125],
    unconfirmed: true,
    source: ['City of Richmond', 'https://richmond.ca/parks-recreation/parks/DesignatedParkActivityArea.htm'],
    text: {
      en: {
        place: 'Steveston, Richmond, British Columbia',
        good: 'south to west, from the position of the beach (no local source)',
        warning:
          'We found nothing confirming that riding on the water is allowed here. What the city allows is power kiting <strong>on land</strong>, in a marked area and with a permit. Use this spot only to check the wind.',
        tips: [
          'The city warns that the Fraser River is fast, with a very strong current, and that there are no lifeguards.',
          'Questions about power kiting: parks@richmond.ca.',
        ],
      },
      pt: {
        place: 'Steveston, Richmond, British Columbia',
        good: 'sul a oeste, pela posição da praia (sem fonte local)',
        warning:
          'Não achamos confirmação de que dá para velejar na água aqui. O que a cidade libera é power kite <strong>em terra</strong>, em área marcada e com permissão. Use este ponto só para ver o vento.',
        tips: [
          'A cidade avisa que o rio Fraser é rápido, com corrente muito forte, e que não há salva-vidas.',
          'Dúvidas sobre power kite: parks@richmond.ca.',
        ],
      },
    },
  },
  {
    id: 'boundary',
    region: 'bc',
    name: 'Boundary Bay',
    lat: 49.0086,
    lon: -123.0366,
    windPoint: [49.01, -122.97],
    timezone: 'America/Vancouver',
    goodDirs: [90, 200],
    badDirs: [225, 350],
    season: [1, 2, 3, 4, 5, 9, 10, 11, 12],
    source: ['Unplug Kitesurf', 'https://www.unplug-kitesurf.com/spots/boundary-bay-canada'],
    text: {
      en: {
        place: 'Tsawwassen, British Columbia',
        good: 'southeast to south',
        tips: [
          'Shallow water, good for learning. At low tide it is a long walk to the water.',
          'In winter the water is between 5 and 12 °C: you need a thick wetsuit or a drysuit.',
          'The regional park beach next door does not allow kites.',
        ],
      },
      pt: {
        place: 'Tsawwassen, British Columbia',
        good: 'sudeste a sul',
        tips: [
          'Água rasa, bom para aprender. Na maré baixa, a caminhada até a água é longa.',
          'No inverno a água fica entre 5 e 12 °C: precisa de roupa grossa ou seca.',
          'A praia do parque regional ao lado não permite kite.',
        ],
      },
    },
  },
];
