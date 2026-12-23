// All times are in seconds. Each stop has a stable frame for direct links and reduced motion.
export const scenes = [
  {
    key: "spotlight",
    label: "Spotlight",
    start: 0,
    still: 1.42,
    hold: 3.05,
    alt: "India highlighted in gold.",
  },
  {
    key: "tour",
    label: "Tour",
    start: 3.4,
    still: 7.77,
    hold: 8.38,
    alt: "A journey from India through Thailand to Japan.",
  },
  {
    key: "routes",
    label: "Routes",
    start: 8.7,
    still: 12.14,
    hold: 12.95,
    alt: "Seven illustrative routes radiating from Mumbai.",
  },
  {
    key: "unfold",
    label: "Unfold",
    start: 13.2,
    still: 16.05,
    hold: 16.18,
    alt: "The world unfolds to a flat map with the routes in place.",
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
];
export const duration = 49;
export const mod = (a: number, b: number) => ((a % b) + b) % b;
export const unit = (x: number) => Math.max(0, Math.min(x, 1));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (x: number) => unit(x) ** 2 * (3 - 2 * unit(x));
const ease = (x: number) => (x < 0.5 ? 4 * unit(x) ** 3 : 1 - (-2 * unit(x) + 2) ** 3 / 2);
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
  let x = 72 + 4 * Math.sin((t - 1.42) * 0.75),
    y = 23.5,
    z = 1;
  const a = ease((t - 3.4) / 1.44),
    b = ease((t - 5.8) / 1.52),
    r = ease((t - 8.7) / 1.92);
  x = mix(mix(mix(x, 99, a), 136, b), 80 - 3.8 * (t - 11.4), r);
  y = mix(mix(mix(y, 16, a), 35, b), 14, r);
  z += 0.115 * a + 0.052 * b - 0.235 * r;
  const start = smooth((t - 13.2) / 2.55),
    stop = smooth((t - 17.35) / 2.9);
  const morph = 1 - start + stop;
  x = mix(mix(x, 0, start), -60, stop);
  y = mix(mix(y, 0, start), -11, stop);

  const pulse = (from: number, into: number, to: number, out: number) =>
    smooth((t - from) / into) * (1 - smooth((t - to) / out));
  const dat = pulse(16.88, 0.83, 21, 0.98);
  const arc = pulse(9.17, 1.1, 16.21, 0.85);
  const city = pulse(21, 0.98, 25.8, 1.1);
  const timeline = pulse(27.5, 0.75, 32.2, 0.72);
  const relief = pulse(32.2, 1.2, 36.7, 1.18);
  const blueprint = pulse(36.7, 1.26, 41, 1.13);
  const quiz = pulse(41.55, 0.65, 47.12, 0.91);
  const fade = 1 - smooth((t - 8.55) / 0.76),
    reset = smooth((t - 47.92) / 0.95);
  const weights = [
    (1 - smooth((t - 3.73) / 0.6)) * fade + reset + timeline,
    (smooth((t - 3.73) / 0.6) - smooth((t - 6.25) / 0.66)) * fade,
    smooth((t - 6.25) / 0.66) * fade,
  ];
  const move = (begin: number, seconds: number, lon: number, lat: number, zoom: number) => {
    const u = smooth((t - begin) / seconds);
    x = mix(x, lon, u);
    y = mix(y, lat, u);
    z = mix(z, zoom, u);
  };
  move(21, 1.65, -100 + 1.65 * (t - 22.7), 36, 1.03);
  move(25.8, 2.1, 77 + 1.9 * Math.sin(t), 20, 0.94);
  move(32.2, 1.7, 75 + 5.25 * (t - 33), 35, 1.002);
  move(36.7, 1.65, 113 + 10 * (t - 37.9), 8, 1);
  move(41, 1.45, 134 + 2.6 * Math.sin(t), -25, 0.975);
  move(47, 2, 72 + 4 * Math.sin(-1.42 * 0.75), 23.5, 1);
  return { x, y, z, morph, dat, weights, arc, city, timeline, relief, blueprint, quiz };
}
