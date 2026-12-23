// Longitude, latitude, scale and projection at the end of each camera move.
type Shot = [
  key: string,
  label: string,
  alt: string,
  lon: number,
  lat: number,
  zoom: number,
  morph: 0 | 1,
];
const shotList: Shot[] = [
  [
    "daylight",
    "Daylight",
    "Sunset moves across Asia and Africa during a simulated equinox.",
    44,
    18,
    1,
    1,
  ],
  [
    "clocks",
    "Clocks",
    "Three synchronized clocks show local time in São Paulo, Accra and Tokyo.",
    0,
    0,
    1,
    0,
  ],
  ["reach", "Reach", "Rings mark 500, 1,000 and 2,000 kilometers from Dubai.", 55, 25, 1.14, 1],
  ["distance", "Distance", "Great-circle distance from Lisbon to New York.", -42, 36, 1.02, 1],
  [
    "columns",
    "Columns",
    "Bars show sample order counts in North American cities.",
    -99,
    21,
    0.94,
    1,
  ],
  [
    "heatmap",
    "Heatmap",
    "Sample orders across North America shown as a density heatmap.",
    -99,
    38,
    1.07,
    1,
  ],
  ["tracking", "Tracking", "A simulated ship voyage from Miami to Lisbon.", -44, 32, 1, 1],
  [
    "contours",
    "Contours",
    "Color and contour lines trace the height of the Andes.",
    -73,
    -20,
    1.1,
    1,
  ],
  ["dots", "Dots", "Continents unfold into a world map of luminous dots.", 0, 0, 1, 0],
  [
    "orbit",
    "Orbit",
    "An illustrative satellite orbit and its footprint above Earth.",
    55,
    12,
    0.86,
    1,
  ],
];
const secondAct = 47.8;
const shotLength = 5.5;
const shots = shotList.map(([key, label, alt, lon, lat, zoom, morph], i) => {
  const start = secondAct + i * shotLength;
  return {
    key,
    label,
    alt,
    start,
    still: start + 4.14,
    hold: start + 4.8,
    lon,
    lat,
    zoom,
    morph,
    night: ["clocks", "distance", "columns", "heatmap", "tracking"].includes(key),
  };
});
export const duration = secondAct + shotLength * shots.length;

// All times are in seconds. Each stop has a stable frame for direct links and reduced motion.
export const scenes = [
  {
    key: "unfold",
    label: "Unfold",
    start: 0,
    still: 4.12,
    hold: 5.1,
    alt: "The world unfolds to a flat map with the routes in place.",
  },
  {
    key: "spotlight",
    label: "Spotlight",
    start: 5.5,
    still: 8.15,
    hold: 8.8,
    alt: "India highlighted and labeled on the globe.",
  },
  {
    key: "tour",
    label: "Tour",
    start: 9.1,
    still: 12.8,
    hold: 13.2,
    alt: "A journey from India through Thailand to Japan.",
  },
  {
    key: "routes",
    label: "Routes",
    start: 13.4,
    still: 16.4,
    hold: 16.86,
    alt: "Seven illustrative routes radiating from Mumbai.",
  },
  {
    key: "data",
    label: "Data",
    start: 17.1,
    still: 20.3,
    hold: 20.65,
    alt: "Share of land covered by forest in 2020, from 0 to 100 percent.",
  },
  {
    key: "cities",
    label: "Cities",
    start: 21,
    still: 24.44,
    hold: 25.48,
    alt: "Pulsing city markers across North America after dark.",
  },
  {
    key: "timeline",
    label: "Timeline",
    start: 25.8,
    still: 31.54,
    hold: 31.88,
    alt: "Internet use in India grew from zero in 1990 to 60.3 percent of the population in 2023.",
  },
  {
    key: "relief",
    label: "Relief",
    start: 32.2,
    still: 35.21,
    hold: 36.4,
    alt: "Exaggerated topographic relief over the Himalayas.",
  },
  {
    key: "blueprint",
    label: "Blueprint",
    start: 36.7,
    still: 39.63,
    hold: 40.76,
    alt: "A luminous graticule tracing continents and borders.",
  },
  {
    key: "quiz",
    label: "Quiz",
    start: 41,
    still: 43.1,
    hold: 46.92,
    alt: "Name the highlighted country before the answer is revealed.",
  },
  ...shots,
];
export const mod = (a: number, b: number) => ((a % b) + b) % b;
export const unit = (x: number) => Math.max(0, Math.min(x, 1));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (x: number) => unit(x) ** 2 * (3 - 2 * unit(x));
export const rad = Math.PI / 180;
export const sceneAt = (t: number) =>
  scenes.reduce((active, d, i) => (t >= d.start ? i : active), 0);
export type Place = [name: string, longitude: number, latitude: number];
export const locations: Place[] = [
  ["India", 79, 21],
  ["Thailand", 100.9, 15.2],
  ["Japan", 138.8, 36.3],
  ["Australia", 134, -25],
];
export const ids = ["356", "764", "392", "036"];
export const hub: Place = ["Mumbai", 72.878, 19.076];
export const cities: Place[] = [
  ["Dubai", 55.27, 25.2],
  ["Nairobi", 36.82, -1.29],
  ["Singapore", 103.82, 1.35],
  ["Bangkok", 100.5, 13.76],
  ["Tokyo", 139.69, 35.68],
  ["London", -0.128, 51.507],
  ["Perth", 115.86, -31.95],
];
export const markers: Place[] = [
  ["Seattle", -122.33, 47.61],
  ["Los Angeles", -118.24, 34.05],
  ["Chicago", -87.63, 41.88],
  ["New York", -74, 40.71],
  ["Miami", -80.19, 25.76],
];

export function pose(t: number) {
  const scene = scenes[sceneAt(t)];
  const seconds = t - scene.start;
  const opening = [78, 16, 1] as const;
  const flat = smooth((t - 1.05) / 2.75);
  let morph = 1 - flat;
  let x = (opening[0] - 3 * t) * morph,
    y = opening[1] * morph,
    z: number = opening[2];
  const move = (
    begin: number,
    seconds: number,
    lon: number,
    lat: number,
    zoom: number,
    projection = 1,
  ) => {
    const u = smooth((t - begin) / seconds);
    x = mix(x, lon, u);
    y = mix(y, lat, u);
    z = mix(z, zoom, u);
    morph = mix(morph, projection, u);
  };
  move(5.5, 1.82, 72 + 4 * Math.sin((t - 8.15) * 0.75), 23.5, 1);
  move(9.1, 1.25, 99, 16, 1.115);
  move(11.25, 1.32, 136, 35, 1.167);
  move(13.4, 1.58, 80 - 3.8 * (t - 15.35), 14, 0.932);
  move(17.1, 2.52, -60, -11, 0.932);

  const pulse = (from: number, into: number, to: number, out: number) =>
    smooth((t - from) / into) * (1 - smooth((t - to) / out));
  const dat = pulse(17.1, 0.83, 21, 0.98);
  const arc =
    1 -
    smooth((t - 5.5) / 0.83) +
    pulse(13.7, 0.98, 17.1, 0.85) +
    smooth((t - (duration - 0.65)) / 0.65);
  const city = pulse(21, 0.98, 25.8, 1.1);
  const timeline = pulse(27.5, 0.75, 32.2, 0.72);
  const relief = pulse(32.2, 1.2, 36.7, 1.18);
  const blueprint = pulse(36.7, 1.26, 41, 1.13);
  const quiz = pulse(41.55, 0.65, 47.12, 0.68);
  const weights = [
    pulse(6.7, 0.51, 9.42, 0.58) + timeline,
    pulse(9.42, 0.58, 11.62, 0.6),
    pulse(11.62, 0.6, 13.4, 0.62),
  ];
  move(21, 1.65, -100 + 1.65 * (t - 22.7), 36, 1.03);
  move(25.8, 2.1, 77 + 1.9 * Math.sin(t), 20, 0.94);
  move(32.2, 1.7, 75 + 5.25 * (t - 33), 35, 1.002);
  move(36.7, 1.65, 113 + 10 * (t - 37.9), 8, 1);
  move(41, 1.45, 134 + 2.6 * Math.sin(t), -25, 0.975);
  let night = 0;
  if (t >= secondAct) {
    for (const [i, { start, lon, lat, zoom, morph: projection, night: dark }] of shots.entries()) {
      if (t < start) break;
      const shift = projection === 0 || shots[i - 1]?.morph === 0;
      move(start, shift ? 1.96 : 1.47, lon, lat, zoom, projection);
      night = mix(night, Number(dark), smooth((t - start) / 1.18));
    }
    move(duration - 0.68, 0.68, ...opening);
  }
  // Keep the inclined orbit off screen until the sphere has fully formed.
  const fadeIn =
    scene.key === "orbit" ? smooth((seconds - 1.96) / 0.36) : smooth((seconds - 0.57) / 1.14);
  const alpha = t >= secondAct ? fadeIn * (1 - smooth((seconds - 4.81) / 0.68)) : 0;
  return {
    x,
    y,
    z,
    morph,
    dat,
    weights,
    arc,
    city,
    timeline,
    relief,
    blueprint,
    quiz,
    night,
    alpha,
  };
}
