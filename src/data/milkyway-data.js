// ═══════════════════════════════════════════
// CosmosVault — Milky Way Explorer Data
// ═══════════════════════════════════════════

export const milkyWayRegions = [
  { name: 'Orion Arm', description: 'Our home arm, also called the Orion Spur. Contains our Solar System.', angle: 80, radius: 0.55 },
  { name: 'Perseus Arm', description: 'A major spiral arm located outward from Orion Arm.', angle: 120, radius: 0.72 },
  { name: 'Sagittarius Arm', description: 'An inner spiral arm between us and the galactic center.', angle: 50, radius: 0.4 },
  { name: 'Scutum-Centaurus Arm', description: 'One of the two major arms of the Milky Way.', angle: 200, radius: 0.35 },
  { name: 'Norma Arm', description: 'An inner arm near the galactic center.', angle: 260, radius: 0.25 },
  { name: 'Galactic Center', description: 'Home to Sagittarius A*, a supermassive black hole with 4 million solar masses.', angle: 0, radius: 0 },
];

export const notableStars = [
  {
    name: 'Sun (Sol)',
    type: 'G2V Main Sequence',
    distance: '0 (our star)',
    magnitude: -26.74,
    temperature: '5,778 K',
    luminosity: '1 L☉',
    description: 'Our home star, a middle-aged yellow dwarf about 4.6 billion years old. Located in the Orion Arm, about 26,000 light-years from the galactic center.',
    x: 0.55, y: 0.48,
    color: '#ffd700',
    size: 6
  },
  {
    name: 'Sirius',
    type: 'A1V Main Sequence',
    distance: '8.6 ly',
    magnitude: -1.46,
    temperature: '9,940 K',
    luminosity: '25.4 L☉',
    description: 'The brightest star in the night sky. Part of the constellation Canis Major. It is actually a binary system — Sirius A (a white main-sequence star) and Sirius B (a white dwarf).',
    x: 0.52, y: 0.46,
    color: '#a8c8ff',
    size: 5
  },
  {
    name: 'Betelgeuse',
    type: 'Red Supergiant',
    distance: '700 ly',
    magnitude: 0.42,
    temperature: '3,600 K',
    luminosity: '126,000 L☉',
    description: 'A massive red supergiant in Orion, nearing the end of its life. It will explode as a supernova within the next 100,000 years, potentially bright enough to be visible in daylight.',
    x: 0.58, y: 0.44,
    color: '#ff6b35',
    size: 7
  },
  {
    name: 'Rigel',
    type: 'Blue Supergiant',
    distance: '860 ly',
    magnitude: 0.13,
    temperature: '12,100 K',
    luminosity: '120,000 L☉',
    description: 'A blue supergiant and the brightest star in Orion. It shines with the luminosity of 120,000 Suns, serving as a beacon visible from vast distances across the galaxy.',
    x: 0.54, y: 0.52,
    color: '#6bb3ff',
    size: 6
  },
  {
    name: 'Vega',
    type: 'A0V Main Sequence',
    distance: '25 ly',
    magnitude: 0.03,
    temperature: '9,602 K',
    luminosity: '40 L☉',
    description: 'One of the brightest stars near our Sun, located in Lyra. Vega was the North Star around 12,000 BC and will be again in about 13,727 years due to axial precession.',
    x: 0.56, y: 0.45,
    color: '#c8d8ff',
    size: 5
  },
  {
    name: 'Polaris',
    type: 'F7 Supergiant',
    distance: '433 ly',
    magnitude: 1.98,
    temperature: '6,015 K',
    luminosity: '1,260 L☉',
    description: 'The current North Star, located at the tip of Ursa Minor. It is actually a triple star system and a Cepheid variable, pulsating slightly in brightness.',
    x: 0.57, y: 0.40,
    color: '#fff5d4',
    size: 5
  },
  {
    name: 'Proxima Centauri',
    type: 'M5.5Ve Red Dwarf',
    distance: '4.24 ly',
    magnitude: 11.13,
    temperature: '3,042 K',
    luminosity: '0.0017 L☉',
    description: 'The closest star to our Sun, part of the Alpha Centauri triple star system. It has at least two planets, including Proxima b in the habitable zone.',
    x: 0.54, y: 0.485,
    color: '#ff8866',
    size: 3
  },
  {
    name: 'Sagittarius A*',
    type: 'Supermassive Black Hole',
    distance: '26,000 ly',
    magnitude: 'N/A',
    temperature: 'N/A',
    luminosity: '~10⁶ L☉ (accretion)',
    description: 'The supermassive black hole at the center of our galaxy, with a mass of about 4 million Suns. Its event horizon is about 12 million km across.',
    x: 0.5, y: 0.5,
    color: '#8b5cf6',
    size: 8
  },
  {
    name: 'Deneb',
    type: 'A2 Supergiant',
    distance: '2,615 ly',
    magnitude: 1.25,
    temperature: '8,525 K',
    luminosity: '196,000 L☉',
    description: 'One of the most luminous stars known, shining with the light of nearly 200,000 Suns. Part of the Summer Triangle and the brightest star in Cygnus.',
    x: 0.6, y: 0.42,
    color: '#d0e0ff',
    size: 6
  },
  {
    name: 'Antares',
    type: 'Red Supergiant',
    distance: '554 ly',
    magnitude: 0.96,
    temperature: '3,660 K',
    luminosity: '75,900 L☉',
    description: 'The heart of Scorpius, a red supergiant so large that if placed at our Sun\'s position, its surface would extend past the orbit of Mars.',
    x: 0.48, y: 0.54,
    color: '#ff4444',
    size: 7
  },
  {
    name: 'Aldebaran',
    type: 'K5 III Giant',
    distance: '65 ly',
    magnitude: 0.86,
    temperature: '3,910 K',
    luminosity: '518 L☉',
    description: 'The "Eye of Taurus," an orange giant star about 44 times the diameter of our Sun. It appears to be in the Hyades star cluster but is actually much closer.',
    x: 0.52, y: 0.50,
    color: '#ff9944',
    size: 5
  },
  {
    name: 'Canopus',
    type: 'A9 Bright Giant',
    distance: '310 ly',
    magnitude: -0.74,
    temperature: '7,400 K',
    luminosity: '10,700 L☉',
    description: 'The second-brightest star in the night sky after Sirius. Widely used for spacecraft navigation due to its brightness and position away from the galactic plane.',
    x: 0.50, y: 0.55,
    color: '#fff8e8',
    size: 6
  }
];
