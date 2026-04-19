// ═══════════════════════════════════════════
// CosmosVault — Constellations Data (All 88)
// ═══════════════════════════════════════════

// Featured constellations with full data (the most interesting ones with star connections)
export const featuredConstellations = [
  {
    name: 'Orion',
    latin: 'Orion',
    mythology: 'Named after the great hunter of Greek mythology, placed in the sky by Zeus.',
    bestSeason: 'Winter',
    mainStars: ['Betelgeuse', 'Rigel', 'Bellatrix', 'Mintaka', 'Alnilam', 'Alnitak', 'Saiph'],
    stars: [
      { name: 'Betelgeuse', x: 0.35, y: 0.25, mag: 0.42, type: 'Red Supergiant', dist: '700 ly' },
      { name: 'Rigel', x: 0.65, y: 0.80, mag: 0.13, type: 'Blue Supergiant', dist: '860 ly' },
      { name: 'Bellatrix', x: 0.60, y: 0.25, mag: 1.64, type: 'Blue Giant', dist: '250 ly' },
      { name: 'Mintaka', x: 0.42, y: 0.50, mag: 2.23, type: 'Multiple Star', dist: '1,200 ly' },
      { name: 'Alnilam', x: 0.50, y: 0.50, mag: 1.69, type: 'Blue Supergiant', dist: '2,000 ly' },
      { name: 'Alnitak', x: 0.58, y: 0.50, mag: 1.77, type: 'Multiple Star', dist: '1,260 ly' },
      { name: 'Saiph', x: 0.38, y: 0.80, mag: 2.06, type: 'Blue Supergiant', dist: '650 ly' },
    ],
    lines: [[0,2],[0,3],[2,5],[3,4],[4,5],[3,6],[5,1]],
    cx: 0.15, cy: 0.40
  },
  {
    name: 'Ursa Major',
    latin: 'Ursa Major',
    mythology: 'The Great Bear - in Greek myth, Callisto was transformed into a bear by Hera.',
    bestSeason: 'Spring',
    mainStars: ['Dubhe', 'Merak', 'Phecda', 'Megrez', 'Alioth', 'Mizar', 'Alkaid'],
    stars: [
      { name: 'Dubhe', x: 0.30, y: 0.20, mag: 1.79, type: 'Orange Giant', dist: '123 ly' },
      { name: 'Merak', x: 0.30, y: 0.40, mag: 2.37, type: 'A-type Star', dist: '79 ly' },
      { name: 'Phecda', x: 0.50, y: 0.45, mag: 2.44, type: 'A-type Star', dist: '84 ly' },
      { name: 'Megrez', x: 0.50, y: 0.25, mag: 3.31, type: 'A-type Star', dist: '81 ly' },
      { name: 'Alioth', x: 0.65, y: 0.20, mag: 1.77, type: 'A-type Star', dist: '81 ly' },
      { name: 'Mizar', x: 0.75, y: 0.30, mag: 2.04, type: 'Multiple Star', dist: '78 ly' },
      { name: 'Alkaid', x: 0.85, y: 0.20, mag: 1.86, type: 'B-type Star', dist: '104 ly' },
    ],
    lines: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],
    cx: 0.25, cy: 0.15
  },
  {
    name: 'Scorpius',
    latin: 'Scorpius',
    mythology: 'The scorpion sent by Gaia to slay Orion. They were placed on opposite sides of the sky.',
    bestSeason: 'Summer',
    mainStars: ['Antares', 'Shaula', 'Sargas', 'Dschubba', 'Acrab'],
    stars: [
      { name: 'Antares', x: 0.40, y: 0.35, mag: 0.96, type: 'Red Supergiant', dist: '554 ly' },
      { name: 'Dschubba', x: 0.35, y: 0.15, mag: 2.32, type: 'Blue Subgiant', dist: '444 ly' },
      { name: 'Acrab', x: 0.25, y: 0.10, mag: 2.62, type: 'Multiple Star', dist: '530 ly' },
      { name: 'Shaula', x: 0.75, y: 0.85, mag: 1.63, type: 'Blue Subgiant', dist: '571 ly' },
      { name: 'Sargas', x: 0.65, y: 0.75, mag: 1.87, type: 'F-type Star', dist: '270 ly' },
      { name: 'Epsilon Sco', x: 0.50, y: 0.50, mag: 2.29, type: 'K-type Giant', dist: '65 ly' },
      { name: 'Kappa Sco', x: 0.60, y: 0.65, mag: 2.41, type: 'B-type Star', dist: '480 ly' },
    ],
    lines: [[2,1],[1,0],[0,5],[5,6],[6,4],[4,3]],
    cx: 0.55, cy: 0.65
  },
  {
    name: 'Leo',
    latin: 'Leo',
    mythology: 'The Nemean Lion, slain by Hercules as his first labor. Its hide was impervious to weapons.',
    bestSeason: 'Spring',
    mainStars: ['Regulus', 'Denebola', 'Algieba', 'Zosma'],
    stars: [
      { name: 'Regulus', x: 0.25, y: 0.65, mag: 1.40, type: 'B-type Star', dist: '77 ly' },
      { name: 'Denebola', x: 0.85, y: 0.50, mag: 2.14, type: 'A-type Star', dist: '36 ly' },
      { name: 'Algieba', x: 0.35, y: 0.30, mag: 2.08, type: 'Giant Star', dist: '126 ly' },
      { name: 'Zosma', x: 0.65, y: 0.40, mag: 2.56, type: 'A-type Star', dist: '58 ly' },
      { name: 'Eta Leo', x: 0.30, y: 0.15, mag: 3.52, type: 'A-type Star', dist: '2,000 ly' },
      { name: 'Chertan', x: 0.55, y: 0.55, mag: 3.33, type: 'A-type Star', dist: '165 ly' },
    ],
    lines: [[4,2],[2,0],[0,5],[5,3],[3,1],[2,3]],
    cx: 0.35, cy: 0.30
  },
  {
    name: 'Cassiopeia',
    latin: 'Cassiopeia',
    mythology: 'The vain queen of Ethiopian mythology, punished by Poseidon for boasting about her beauty.',
    bestSeason: 'Autumn',
    mainStars: ['Schedar', 'Caph', 'Gamma Cas', 'Ruchbah', 'Segin'],
    stars: [
      { name: 'Schedar', x: 0.20, y: 0.50, mag: 2.24, type: 'Orange Giant', dist: '228 ly' },
      { name: 'Caph', x: 0.10, y: 0.30, mag: 2.27, type: 'F-type Giant', dist: '54 ly' },
      { name: 'Gamma Cas', x: 0.40, y: 0.20, mag: 2.47, type: 'B-type Star', dist: '550 ly' },
      { name: 'Ruchbah', x: 0.60, y: 0.45, mag: 2.68, type: 'A-type Star', dist: '99 ly' },
      { name: 'Segin', x: 0.80, y: 0.30, mag: 3.37, type: 'B-type Star', dist: '440 ly' },
    ],
    lines: [[1,0],[0,2],[2,3],[3,4]],
    cx: 0.75, cy: 0.12
  },
  {
    name: 'Cygnus',
    latin: 'Cygnus',
    mythology: 'The Swan — Zeus disguised himself as a swan to seduce Leda, or Orpheus placed among the stars.',
    bestSeason: 'Summer',
    mainStars: ['Deneb', 'Sadr', 'Gienah', 'Albireo'],
    stars: [
      { name: 'Deneb', x: 0.50, y: 0.10, mag: 1.25, type: 'A-type Supergiant', dist: '2,615 ly' },
      { name: 'Sadr', x: 0.50, y: 0.40, mag: 2.20, type: 'F-type Supergiant', dist: '1,800 ly' },
      { name: 'Gienah', x: 0.30, y: 0.55, mag: 2.48, type: 'A-type Star', dist: '72 ly' },
      { name: 'Delta Cyg', x: 0.70, y: 0.55, mag: 2.87, type: 'B-type Star', dist: '165 ly' },
      { name: 'Albireo', x: 0.50, y: 0.85, mag: 3.08, type: 'Double Star', dist: '430 ly' },
    ],
    lines: [[0,1],[1,4],[2,1],[1,3]],
    cx: 0.65, cy: 0.25
  },
  {
    name: 'Lyra',
    latin: 'Lyra',
    mythology: 'The lyre of Orpheus, whose music could charm all living things and even stones.',
    bestSeason: 'Summer',
    mainStars: ['Vega', 'Sheliak', 'Sulafat'],
    stars: [
      { name: 'Vega', x: 0.50, y: 0.15, mag: 0.03, type: 'A-type Star', dist: '25 ly' },
      { name: 'Sheliak', x: 0.40, y: 0.55, mag: 3.45, type: 'Eclipsing Binary', dist: '960 ly' },
      { name: 'Sulafat', x: 0.60, y: 0.55, mag: 3.24, type: 'B-type Giant', dist: '620 ly' },
      { name: 'Delta2 Lyr', x: 0.35, y: 0.80, mag: 4.30, type: 'M-type Giant', dist: '740 ly' },
      { name: 'Zeta Lyr', x: 0.65, y: 0.80, mag: 4.37, type: 'A-type Star', dist: '156 ly' },
    ],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,4]],
    cx: 0.70, cy: 0.20
  },
  {
    name: 'Aquila',
    latin: 'Aquila',
    mythology: 'The eagle that carried Zeus\'s thunderbolts and brought Ganymede to Mount Olympus.',
    bestSeason: 'Summer',
    mainStars: ['Altair', 'Tarazed', 'Alshain'],
    stars: [
      { name: 'Altair', x: 0.50, y: 0.45, mag: 0.77, type: 'A-type Star', dist: '16.7 ly' },
      { name: 'Tarazed', x: 0.42, y: 0.30, mag: 2.72, type: 'K-type Giant', dist: '395 ly' },
      { name: 'Alshain', x: 0.55, y: 0.58, mag: 3.71, type: 'G-type Subgiant', dist: '45 ly' },
      { name: 'Theta Aql', x: 0.35, y: 0.70, mag: 3.23, type: 'B-type Star', dist: '287 ly' },
      { name: 'Lambda Aql', x: 0.65, y: 0.20, mag: 3.44, type: 'B-type Star', dist: '125 ly' },
    ],
    lines: [[4,1],[1,0],[0,2],[2,3]],
    cx: 0.50, cy: 0.45
  },
];

// All 88 constellation names for the full list view
export const allConstellations = [
  'Andromeda','Antlia','Apus','Aquarius','Aquila','Ara','Aries','Auriga',
  'Boötes','Caelum','Camelopardalis','Cancer','Canes Venatici','Canis Major',
  'Canis Minor','Capricornus','Carina','Cassiopeia','Centaurus','Cepheus',
  'Cetus','Chamaeleon','Circinus','Columba','Coma Berenices','Corona Australis',
  'Corona Borealis','Corvus','Crater','Crux','Cygnus','Delphinus','Dorado',
  'Draco','Equuleus','Eridanus','Fornax','Gemini','Grus','Hercules','Horologium',
  'Hydra','Hydrus','Indus','Lacerta','Leo','Leo Minor','Lepus','Libra','Lupus',
  'Lynx','Lyra','Mensa','Microscopium','Monoceros','Musca','Norma','Octans',
  'Ophiuchus','Orion','Pavo','Pegasus','Perseus','Phoenix','Pictor','Pisces',
  'Piscis Austrinus','Puppis','Pyxis','Reticulum','Sagitta','Sagittarius',
  'Scorpius','Sculptor','Scutum','Serpens','Sextans','Taurus','Telescopium',
  'Triangulum','Triangulum Australe','Tucana','Ursa Major','Ursa Minor','Vela',
  'Virgo','Volans','Vulpecula'
];
