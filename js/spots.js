/*
 * Map spots. To add one, copy a block and change the values.
 *
 * lat, lon      where the pin sits on the map
 * region        'rj' (Rio de Janeiro), 'ne' (Northeast Brazil) or 'bc' (British Columbia)
 * model         'global' or 'regional' (Canada only), see MODELS in config.js
 * windPoint     where the wind is read: at sea for 'global', at the spot for 'regional'
 * goodDirs      good direction range, in degrees the wind comes FROM
 * badDirs       range where the wind blows away from the beach
 *               (0 north, 90 east, 180 south, 270 west)
 * season        season months according to the source, from 1 to 12
 * modelBlind    the model history is useless here; only the local season is shown
 * text          texts per language; season is only needed with modelBlind
 */
export const SPOTS = [
  {
    id: 'barra',
    region: 'rj',
    name: 'Barra da Tijuca',
    lat: -23.0158,
    lon: -43.3053,
    model: 'global',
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
    id: 'cabo-frio',
    region: 'rj',
    name: 'Cabo Frio',
    lat: -22.8893,
    lon: -42.0213,
    model: 'global',
    windPoint: [-22.91, -41.97],
    timezone: 'America/Sao_Paulo',
    goodDirs: [55, 200],
    badDirs: [260, 20],
    season: [9, 10, 11, 12, 1, 2, 3],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/cabo-frio'],
    text: {
      en: {
        place: 'Forte Beach, Cabo Frio, Rio de Janeiro',
        good: 'east to southeast; northeast in summer',
        tips: [
          'For intermediate and advanced riders.',
          'In winter, cold fronts bring strong south and southwest wind for two or three days.',
        ],
      },
      pt: {
        place: 'Praia do Forte, Cabo Frio, Rio de Janeiro',
        good: 'leste a sudeste; nordeste no verão',
        tips: [
          'Pico para intermediários e avançados.',
          'No inverno, as frentes frias trazem vento forte de sul e sudoeste por dois ou três dias.',
        ],
      },
    },
  },
  {
    id: 'arubinha',
    region: 'rj',
    name: 'Arubinha',
    lat: -22.9015,
    lon: -42.2805,
    model: 'global',
    windPoint: [-22.9, -42.27],
    timezone: 'America/Sao_Paulo',
    goodDirs: [340, 110],
    badDirs: [150, 215],
    season: [9, 10, 11, 12, 1, 2, 3],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/arubinha'],
    text: {
      en: {
        place: 'Ponta da Alcaíra, Araruama Lagoon, Rio de Janeiro',
        good: 'north to northeast; east also works',
        warning: `The model has no cell just for the lagoon, so the wind may be different from what is shown.`,
        tips: [
          'Flat, shallow water, good for learning.',
          'The road is unpaved, with soft sand and mud after rain.',
        ],
      },
      pt: {
        place: 'Ponta da Alcaíra, Lagoa de Araruama, Rio de Janeiro',
        good: 'norte a nordeste; leste também funciona',
        warning: `O modelo não tem um ponto só para a lagoa, então o vento pode ser diferente do que aparece aqui.`,
        tips: [
          'Água lisa e rasa, boa para aprender.',
          'A estrada é de terra, com areia fofa e atoleiro depois de chuva.',
        ],
      },
    },
  },
  {
    id: 'cumbuco',
    region: 'ne',
    name: 'Cumbuco',
    lat: -3.6245,
    lon: -38.731,
    model: 'global',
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
    id: 'taiba',
    region: 'ne',
    name: 'Taíba',
    lat: -3.504,
    lon: -38.9,
    model: 'global',
    windPoint: [-3.47, -38.87],
    timezone: 'America/Fortaleza',
    goodDirs: [10, 125],
    badDirs: [165, 300],
    season: [7, 8, 9, 10, 11, 12, 1],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/taiba'],
    text: {
      en: {
        place: 'São Gonçalo do Amarante, Ceará',
        good: 'easterly trade winds',
        tips: ['The strongest months are August to November.', 'Gusts can be well above the steady wind.'],
      },
      pt: {
        place: 'São Gonçalo do Amarante, Ceará',
        good: 'alísios de leste',
        tips: ['Os meses mais fortes vão de agosto a novembro.', 'A rajada pode passar bem do vento firme.'],
      },
    },
  },
  {
    id: 'icaraizinho',
    region: 'ne',
    name: 'Icaraizinho',
    lat: -3.0225,
    lon: -39.648,
    model: 'global',
    windPoint: [-2.99, -39.64],
    timezone: 'America/Fortaleza',
    goodDirs: [20, 120],
    badDirs: [160, 300],
    season: [7, 8, 9, 10, 11, 12, 1],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/icarai-de-amontada'],
    text: {
      en: {
        place: 'Icaraí de Amontada, Ceará',
        good: 'easterly trade winds, along the beach',
        tips: ['The bay works for every level.', 'About 200 km from Fortaleza.'],
      },
      pt: {
        place: 'Icaraí de Amontada, Ceará',
        good: 'alísios de leste, ao longo da praia',
        tips: ['A baía serve para todos os níveis.', 'Fica a uns 200 km de Fortaleza.'],
      },
    },
  },
  {
    id: 'prea',
    region: 'ne',
    name: 'Preá',
    lat: -2.8129,
    lon: -40.414,
    model: 'global',
    windPoint: [-2.78, -40.42],
    timezone: 'America/Fortaleza',
    goodDirs: [20, 120],
    badDirs: [160, 300],
    season: [7, 8, 9, 10, 11, 12, 1],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/prea'],
    text: {
      en: {
        place: 'Cruz, Ceará, next to Jericoacoara',
        good: 'northeast to east',
        tips: ['Works for every level.', 'At low tide the sea goes out a long way.'],
      },
      pt: {
        place: 'Cruz, Ceará, ao lado de Jericoacoara',
        good: 'nordeste a leste',
        tips: ['Serve para todos os níveis.', 'Na maré baixa o mar recua bastante.'],
      },
    },
  },
  {
    id: 'jeri',
    region: 'ne',
    name: 'Jericoacoara',
    lat: -2.7994,
    lon: -40.5188,
    model: 'global',
    windPoint: [-2.76, -40.52],
    timezone: 'America/Fortaleza',
    goodDirs: [30, 110],
    badDirs: [140, 300],
    season: [7, 8, 9, 10, 11, 12, 1],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/jericoacoara'],
    text: {
      en: {
        place: 'Jijoca de Jericoacoara, Ceará',
        good: 'northeast to east',
        warning: `The kite spot is by the dune, where the wind is gusty and blows away from the beach: not for beginners. In front of the village only windsurfing is allowed. To learn, go to Preá.`,
        tips: ['Ask a local school where you can launch.'],
      },
      pt: {
        place: 'Jijoca de Jericoacoara, Ceará',
        good: 'nordeste a leste',
        warning: `O pico de kite fica ao lado da duna, onde o vento é rajado e sopra para fora da praia: não é para iniciantes. Em frente à vila só é permitido windsurf. Para aprender, vá ao Preá.`,
        tips: ['Pergunte a uma escola local de onde dá para decolar.'],
      },
    },
  },
  {
    id: 'atins',
    region: 'ne',
    name: 'Atins',
    lat: -2.557,
    lon: -42.757,
    model: 'global',
    windPoint: [-2.53, -42.72],
    timezone: 'America/Fortaleza',
    goodDirs: [30, 140],
    badDirs: [180, 330],
    season: [7, 8, 9, 10, 11, 12],
    source: ['Kitelife', 'https://weather.kitelife.com.br/spots/atins'],
    text: {
      en: {
        place: 'Lençóis Maranhenses, Maranhão',
        good: 'northeast to east trade winds',
        tips: [
          'Works for every level: sheltered water inside, open sea outside.',
          'Watch the current at the river mouth. Low tide is better.',
          'Kites are generally not allowed in the lagoons of the national park.',
        ],
      },
      pt: {
        place: 'Lençóis Maranhenses, Maranhão',
        good: 'alísios de nordeste a leste',
        tips: [
          'Serve para todos os níveis: água protegida por dentro, mar aberto por fora.',
          'Cuidado com a correnteza na foz do rio. A maré baixa é melhor.',
          'Em geral, não é permitido velejar nas lagoas do parque nacional.',
        ],
      },
    },
  },
  {
    id: 'squamish',
    region: 'bc',
    name: 'Squamish',
    lat: 49.6812,
    lon: -123.1767,
    model: 'regional',
    windPoint: [49.6812, -123.1767],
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
    model: 'regional',
    windPoint: [49.2777, -123.2214],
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
        tips: [
          'Kites are only allowed at Spanish Banks Extension, at the far west end. Check the <a href="https://vancouver.ca/parks-recreation-culture/windsurfing-skimboarding-and-standup-paddling.aspx">city rules</a> before you go.',
          'Stay at least 300 m away from swimming beaches.',
          'It depends on the tide: the flats dry out quickly, and at low tide there is no water to ride.',
        ],
      },
      pt: {
        place: 'Vancouver, British Columbia',
        good: 'oeste e noroeste',
        tips: [
          'O kite só é permitido na Spanish Banks Extension, no extremo oeste. Confira a <a href="https://vancouver.ca/parks-recreation-culture/windsurfing-skimboarding-and-standup-paddling.aspx">regra da cidade</a> antes de ir.',
          'Fique a pelo menos 300 m das praias de banho.',
          'Depende da maré: os bancos secam rápido e, na maré baixa, não há água para velejar.',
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
    model: 'regional',
    windPoint: [49.1248, -123.1958],
    timezone: 'America/Vancouver',
    goodDirs: [101, 326],
    badDirs: [338, 90],
    source: ["Let's Kite", 'https://lets-kite.com/en/spots/18132/kitesurf/garry-points-park'],
    text: {
      en: {
        place: 'Steveston, Richmond, British Columbia',
        good: 'southeast to northwest, passing through south',
        warning: `<a href="https://lets-kite.com/en/spots/18132/kitesurf/garry-points-park">Let's Kite</a> lists this spot for intermediate riders, with tidal currents, fishing boats and cargo ships. The city only allows power kites <a href="https://richmond.ca/parks-recreation/parks/DesignatedParkActivityArea.htm">in a marked area and with a permit</a>, so check where you can launch.`,
        tips: [
          'The city warns that the Fraser River is fast, with a very strong current, and that there are no lifeguards.',
          'Cold water and soft mud in places. Check the tide table.',
          'Questions about power kiting: parks@richmond.ca.',
        ],
      },
      pt: {
        place: 'Steveston, Richmond, British Columbia',
        good: 'de sudeste a noroeste, passando pelo sul',
        warning: `O <a href="https://lets-kite.com/en/spots/18132/kitesurf/garry-points-park">Let's Kite</a> lista este pico para nível intermediário, com corrente de maré, barcos de pesca e navios. A cidade só libera power kite <a href="https://richmond.ca/parks-recreation/parks/DesignatedParkActivityArea.htm">em área marcada e com permissão</a>, então confirme de onde dá para decolar.`,
        tips: [
          'A cidade avisa que o rio Fraser é rápido, com corrente muito forte, e que não há salva-vidas.',
          'Água fria e lama mole em alguns trechos. Confira a tábua de marés.',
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
    model: 'regional',
    windPoint: [49.0086, -123.0366],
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
          'Shallow water over sand flats. It needs a tide of about 3.7 m and dries out quickly when the tide drops.',
          'In winter the water is between 5 and 12 °C: you need a thick wetsuit or a drysuit.',
          'The regional park beach next door does not allow kites.',
        ],
      },
      pt: {
        place: 'Tsawwassen, British Columbia',
        good: 'sudeste a sul',
        tips: [
          'Água rasa sobre bancos de areia. Precisa de maré de uns 3,7 m e seca rápido quando ela baixa.',
          'No inverno a água fica entre 5 e 12 °C: precisa de roupa grossa ou seca.',
          'A praia do parque regional ao lado não permite kite.',
        ],
      },
    },
  },
];
