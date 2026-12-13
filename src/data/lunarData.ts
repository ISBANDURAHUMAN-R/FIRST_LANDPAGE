export interface LunarLandmark {
  id: string;
  name: string;
  regionType: string;
  coordinates: string;
  elevation: string;
  diameter: string;
  summary: string;
  lat: number;
  lon: number;
}

export interface LunarFact {
  id: string;
  label: string;
  value: number;
  unit: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  displayOverride?: string;
  sublabel: string;
  note: string;
}

export interface LunarMission {
  id: string;
  year: string;
  name: string;
  agency: string;
  milestone: string;
  landingSite: string;
  coordinates: string;
  summary: string;
  telemetryNote: string;
}

export interface SideComparisonItem {
  metric: string;
  nearSide: string;
  farSide: string;
}

export interface FutureInitiative {
  id: string;
  code: string;
  title: string;
  horizon: string;
  summary: string;
  specs: string[];
}

export const NAV_LINKS = [
  { label: 'HOME', href: '#home', sectionId: 'home' },
  { label: 'EXPLORE', href: '#explore', sectionId: 'explore' },
  { label: 'MISSIONS', href: '#missions', sectionId: 'missions' },
  { label: 'ABOUT', href: '#about', sectionId: 'about' },
] as const;

export const LUNAR_LANDMARKS: LunarLandmark[] = [
  {
    id: 'tycho',
    name: 'Tycho Crater',
    regionType: 'Complex Impact Crater',
    coordinates: '43.31° S, 11.36° W',
    elevation: '-4.8 km floor',
    diameter: '85 km',
    summary:
      'One of the youngest major craters on the Moon at 108 million years old, encircled by bright ejecta rays extending over 1,500 kilometers across the southern highlands.',
    lat: -43.31,
    lon: -11.36,
  },
  {
    id: 'mare-tranquillitatis',
    name: 'Mare Tranquillitatis',
    regionType: 'Basaltic Volcanic Plain',
    coordinates: '8.50° N, 31.40° E',
    elevation: '-1.8 km basin',
    diameter: '873 km',
    summary:
      'An ancient flood-basalt lowland rich in titanium-bearing ilmenite, chosen as the landing site of Apollo 11 for its flat horizon and clear radar approach.',
    lat: 8.5,
    lon: 31.4,
  },
  {
    id: 'montes-apenninus',
    name: 'Montes Apenninus',
    regionType: 'Orbital Mountain Chain',
    coordinates: '18.90° N, 3.70° W',
    elevation: '+5.5 km peaks',
    diameter: '600 km arc',
    summary:
      'A towering mountain range sculpted by the cataclysmic Imbrium impact, rising higher than terrestrial alpine ridges and flanking the Hadley-Apennine valley.',
    lat: 18.9,
    lon: -3.7,
  },
  {
    id: 'shackleton',
    name: 'Shackleton Crater',
    regionType: 'Polar Cold Trap',
    coordinates: '89.65° S, 129.78° E',
    elevation: '-4.2 km floor',
    diameter: '21 km',
    summary:
      'Seated directly on the lunar South Pole, its rim basks in near-continuous sunlight while its interior floor remains frozen in eternal shadow harboring water ice.',
    lat: -89.65,
    lon: 129.78,
  },
];

export const LUNAR_FACTS: LunarFact[] = [
  {
    id: 'distance',
    label: 'Mean Distance from Earth',
    value: 384400,
    unit: 'km',
    prefix: '~',
    sublabel: '30 Earth diameters away',
    note: 'Light takes 1.28 seconds to cross the Earth–Moon gulf; the Moon drifts outward 3.8 cm each year.',
  },
  {
    id: 'diameter',
    label: 'Equatorial Diameter',
    value: 3475,
    unit: 'km',
    prefix: '~',
    sublabel: '27% of Earth’s width',
    note: 'Large enough relative to its host planet to stabilize Earth’s axial tilt and drive oceanic tides.',
  },
  {
    id: 'gravity',
    label: 'Surface Gravity',
    value: 16.6,
    unit: 'of Earth',
    prefix: '~1/6 ',
    decimals: 1,
    displayOverride: '1/6',
    sublabel: '1.62 m/s² acceleration',
    note: 'A 75 kg explorer weighs roughly 12.5 kg on the regolith, reshaping gait, dust arcs, and launch energy.',
  },
  {
    id: 'period',
    label: 'Sidereal Orbital Period',
    value: 27.3,
    unit: 'days',
    prefix: '~',
    decimals: 1,
    sublabel: 'Tidally locked rotation',
    note: 'Its axial spin matches its orbit around Earth, keeping one hemisphere turned eternally toward us.',
  },
];

export const LUNAR_MISSIONS: LunarMission[] = [
  {
    id: 'luna-2',
    year: '1959',
    name: 'Luna 2',
    agency: 'Soviet Space Program',
    milestone: 'First human-made spacecraft to reach the lunar surface',
    landingSite: 'Palus Putredinis',
    coordinates: '29.10° N, 0.00° E',
    summary:
      'Launched humanity beyond Earth’s gravitational cradle, releasing a sodium vapor cloud visible from observatories before impacting east of Mare Serenitatis.',
    telemetryNote: 'Transit duration: 33.5 hours · Impact velocity: 3.3 km/s',
  },
  {
    id: 'apollo-11',
    year: '1969',
    name: 'Apollo 11',
    agency: 'NASA',
    milestone: 'First crewed landing and return of lunar geological samples',
    landingSite: 'Tranquility Base',
    coordinates: '0.67° N, 23.47° E',
    summary:
      'Neil Armstrong and Buzz Aldrin piloted Eagle over a boulder-strewn crater to touch down with seconds of descent fuel remaining, returning 21.55 kg of basalt.',
    telemetryNote: 'Surface stay: 21h 36m · EVA distance: ~250 m',
  },
  {
    id: 'lunokhod-1',
    year: '1970',
    name: 'Lunokhod 1',
    agency: 'Soviet Space Program',
    milestone: 'First remote-controlled roving laboratory on another world',
    landingSite: 'Mare Imbrium',
    coordinates: '38.24° N, 35.00° W',
    summary:
      'Operated for 322 Earth days across 10.5 kilometers of volcanic mare, transmitting over 20,000 imagery frames and performing 500 soil mechanical tests.',
    telemetryNote: 'Active lifespan: 11 lunar days · Laser retroreflector active',
  },
  {
    id: 'change-4',
    year: '2019',
    name: 'Chang’e 4',
    agency: 'CNSA',
    milestone: 'First soft landing on the Moon’s unexplored far side',
    landingSite: 'Von Kármán Crater',
    coordinates: '45.46° S, 177.59° E',
    summary:
      'Guided by the Queqiao relay satellite at Earth–Moon L2, the lander and Yutu-2 rover probed ancient mantle material inside the South Pole–Aitken Basin.',
    telemetryNote: 'Relay orbit: Halo L2 · Basin depth: ~8 km',
  },
  {
    id: 'chandrayaan-3',
    year: '2023',
    name: 'Chandrayaan-3',
    agency: 'ISRO',
    milestone: 'First soft landing near the Lunar South Polar region',
    landingSite: 'Statio Shiv Shakti',
    coordinates: '69.37° S, 32.32° E',
    summary:
      'Vikram and Pragyan verified sulfur, aluminum, calcium, and iron signatures in high-latitude highland soil, demonstrating precision terrain-relative navigation.',
    telemetryNote: 'Latitude: 69.37° S · In-situ laser spectroscopy verified',
  },
  {
    id: 'artemis',
    year: '2026+',
    name: 'Artemis Program',
    agency: 'NASA & International Partners',
    milestone: 'Permanent crewed architecture and South Pole infrastructure',
    landingSite: 'Lunar South Pole Peaks',
    coordinates: '89.50° S, ~0°–180°',
    summary:
      'Establishing the Lunar Gateway in Near-Rectilinear Halo Orbit alongside pressurized surface habitats, nuclear surface power, and cryogenic propellant depots.',
    telemetryNote: 'Orbit: NRHO 7-day cycle · Objective: Sustained habitation',
  },
];

export const SIDE_COMPARISON: SideComparisonItem[] = [
  {
    metric: 'Volcanic Maria Coverage',
    nearSide: '31.2% dark basalt plains',
    farSide: '< 1.5% isolated mare basins',
  },
  {
    metric: 'Average Crustal Thickness',
    nearSide: '34 – 42 km thinner lithosphere',
    farSide: '55 – 68 km rugged anorthosite',
  },
  {
    metric: 'Earth Radio Isolation',
    nearSide: 'Continuous terrestrial RF noise',
    farSide: 'Complete natural radio silence',
  },
  {
    metric: 'Dominant Landscape',
    nearSide: 'Smooth lava basins & maria',
    farSide: 'Dense multi-ring impact highlands',
  },
];

export const FUTURE_INITIATIVES: FutureInitiative[] = [
  {
    id: 'south-pole-base',
    code: 'ARCH // 01',
    title: 'South Pole Surface Habitats',
    horizon: '2028 – 2034',
    summary:
      'Pressurized modular habitats anchored to crater rims of eternal light, shielded with sintered lunar regolith against solar particle events and micrometeoroids.',
    specs: ['Regolith radiation shielding', 'Vertical solar tracking arrays', 'Closed-loop ECLSS life support'],
  },
  {
    id: 'ice-isru',
    code: 'ISRU // 02',
    title: 'Cryogenic Water-Ice Extraction',
    horizon: '2029 – 2035',
    summary:
      'Autonomous thermal drills harvesting ancient water ice trapped inside permanently shadowed polar craters—split into breathable oxygen and liquid hydrogen fuel.',
    specs: ['Permanently shadowed cold traps', 'Electrolysis propellant depot', 'Reduces Earth launch mass by 60%'],
  },
  {
    id: 'farside-array',
    code: 'OBS // 03',
    title: 'Far-Side Radio Observatory',
    horizon: '2032+',
    summary:
      'Ultra-long-wavelength dipole arrays deployed inside radio-quiet craters, peering back to the cosmic Dark Ages before the first stars ignited.',
    specs: ['Zero terrestrial RFI interference', 'Sub-30 MHz cosmological window', 'Robotic crater mesh deployment'],
  },
  {
    id: 'gateway-transit',
    code: 'ORBIT // 04',
    title: 'Cis-Lunar Staging & Deep Space',
    horizon: '2027 – 2035',
    summary:
      'Orbital docking nodes and reusable lunar shuttles transforming the Earth–Moon system into humanity’s proving ground for Mars and outer-system transit.',
    specs: ['Near-Rectilinear Halo Orbit', 'Reusable ascent/descent stages', 'Autonomous optical docking'],
  },
];
