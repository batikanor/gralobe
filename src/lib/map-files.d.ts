// Provided by scripts/map-files.ts: the files of the package, or their address on the website.
declare module "map-files/borders" {
  const borders: string | import("topojson-specification").Topology;
  export default borders;
}
declare module "map-files/*" {
  const url: string;
  export default url;
}
