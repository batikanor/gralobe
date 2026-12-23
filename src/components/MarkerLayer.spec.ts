import { type Material, type Mesh, Vector3 } from "three";
import { describe, expect, it, vi } from "vitest";
import { SPHERE_RADIUS } from "../lib/shaders";
import { latLngToVector3, MarkerLayer } from "./MarkerLayer";

describe("geographic marker placement", () => {
  it.each([
    [0, 0, 0, 0, 1],
    [0, 90, 1, 0, 0],
    [0, -90, -1, 0, 0],
    [0, 180, 0, 0, -1],
    [90, 0, 0, 1, 0],
    [-90, 0, 0, -1, 0],
  ])("aligns (%d°, %d°) with the globe shader", (lat, lng, x, y, z) => {
    const actual = latLngToVector3(lat, lng, 1);
    expect(actual.distanceTo(new Vector3(x, y, z))).toBeLessThan(1e-10);
  });

  it.each(["dot", "pin", "spike"] as const)("keeps a %s attached while unfolding", (style) => {
    const layer = new MarkerLayer({ style, maxHeight: 8 });
    layer.setMarkers([{ lat: 30, lng: 90, value: 1 }]);
    const mesh = layer.getGroup().children[0] as Mesh;
    const flat = new Vector3(Math.PI / 2, Math.PI / 6, 0).multiplyScalar(SPHERE_RADIUS);
    const globe = new Vector3(Math.sqrt(3) / 2, 0.5, 0).multiplyScalar(SPHERE_RADIUS);
    for (const morph of [1, 0.8, 0.5, 0.1, 0]) {
      layer.setMorph(morph);
      const localBase = new Vector3(0, style === "dot" ? 0 : -5, 0);
      const expected = flat.clone().lerp(globe, morph ** 2 * (3 - 2 * morph));
      expect(mesh.localToWorld(localBase).distanceTo(expected)).toBeLessThan(1e-8);
    }
    layer.dispose();
  });

  it("releases replaced mesh geometry while retaining shared materials", () => {
    const layer = new MarkerLayer({ style: "spike" });
    layer.setMarkers([{ lat: 0, lng: 0, value: 1 }]);
    const [spike, glow] = layer.getGroup().children as Mesh[];
    const geometry = vi.spyOn(spike.geometry, "dispose");
    const glowGeometry = vi.spyOn(glow.geometry, "dispose");
    const material = vi.spyOn(spike.material as Material, "dispose");
    layer.setConfig({ style: "dot" });
    expect(geometry).toHaveBeenCalledOnce();
    expect(glowGeometry).toHaveBeenCalledOnce();
    expect(material).not.toHaveBeenCalled();
    layer.dispose();
    expect(material).toHaveBeenCalledOnce();
  });
});
