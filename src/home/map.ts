import { Color, Vector3 } from "three";
import { createEarth } from "./earth";
import { mix, rad, smooth, unit } from "./scenes";
import { type Palette, palettes } from "./themes";

interface Frame {
  x: number;
  y: number;
  morph: number;
  radius: number;
  centerX?: number;
  centerY?: number;
  flatWidth?: number;
}

// The film and interactive examples share the same camera, projection and overlay.
export async function createMap(host: HTMLElement, canvas: HTMLCanvasElement, thematic = false) {
  const view = await createEarth(host, thematic);
  const uni = view.uniforms;
  const pen = canvas.getContext("2d")!;
  const vector = new Vector3();
  let colors: Palette | undefined;
  function palette(p: Palette) {
    // Blue uses the original geographic lighting and atmosphere.
    colors = p === palettes.blue ? undefined : p;
    uni.uCustomPalette.value = p !== palettes.blue;
    uni.uPaper.value = p === palettes.paper;
    // The showcase fragment shader writes display RGB values directly.
    uni.uSea.value.set(p.sea).convertLinearToSRGB();
    uni.uLand.value.set(p.land).convertLinearToSRGB();
    uni.uAccent.value.set(p.accent).convertLinearToSRGB();
    uni.uHalo.value.set(p.halo).convertLinearToSRGB();
    view.scene.background = new Color(p.sky);
  }
  let w = 0,
    h = 0,
    cameraDist = 0;
  function size() {
    w = host.clientWidth;
    h = host.clientHeight;
    // Bound the framebuffer on high-DPI displays.
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(3200000 / (w * h)));
    canvas.width = ratio * w;
    canvas.height = ratio * h;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    view.renderer.setPixelRatio(ratio);
    view.renderer.setSize(w, h);
  }
  function position(lon: number, lat: number, elevation = 0) {
    const lonR = lon * rad,
      latR = lat * rad;
    const a = smooth(uni.uMorph.value),
      R = 50 + elevation,
      cos = Math.cos(latR);
    const q = vector
      .set(
        mix(50 * lonR, R * cos * Math.sin(lonR), a),
        mix(50 * latR, R * Math.sin(latR), a),
        mix(elevation, R * cos * Math.cos(lonR), a),
      )
      .applyMatrix4(view.globe.matrixWorld);
    const length = q.length(),
      dot = q.z / length;
    const vis =
      a > 0.82
        ? unit(
            12 * (dot - Math.cos(Math.acos(50 / cameraDist) + Math.acos(Math.min(1, 50 / length)))),
          )
        : 1;
    q.project(view.camera);
    return [((1 + q.x) * w) / 2, ((1 - q.y) * h) / 2, vis];
  }
  function render({
    x,
    y,
    morph,
    radius,
    centerX = w / 2,
    centerY = h / 2,
    flatWidth = Math.min(w * 0.94, h * 1.8),
  }: Frame) {
    const a = smooth(morph);
    const lens = (h * 0.5) / Math.tan(25 * rad);
    const sphereDist = 50 * Math.sqrt(1 + (lens / radius) ** 2);
    const flatDist = (lens * Math.PI * 100) / flatWidth;
    cameraDist = mix(flatDist, sphereDist, a);
    const cam = view.camera;
    cam.position.set(0, 0, cameraDist);
    cam.lookAt(0, 0, 0);
    cam.setViewOffset(w, h, w / 2 - centerX, h / 2 - centerY, w, h);
    cam.updateMatrixWorld();
    view.globe.rotation.set(y * rad, -x * rad, 0, "XYZ");
    uni.uMorph.value = morph;
    view.stars.material.uniforms.uOpacity.value = colors === palettes.paper ? 0 : 0.5 * a;
    view.renderer.render(view.scene, cam);
    pen.clearRect(0, 0, w, h);
    const glow = pen.createRadialGradient(
      centerX,
      centerY,
      radius * 0.98,
      centerX,
      centerY,
      radius * 1.34,
    );
    glow.addColorStop(0, "#50b0ff00");
    glow.addColorStop(0.048, `${colors?.halo ?? "#338cfa"}5f`);
    glow.addColorStop(0.076, `${colors?.halo ?? "#237feb"}38`);
    glow.addColorStop(0.2, `${colors?.halo ?? "#1472e1"}1d`);
    glow.addColorStop(0.6, `${colors?.halo ?? "#145fe2"}08`);
    glow.addColorStop(1, "#0471ff00");
    pen.globalAlpha = smooth((morph - 0.94) / 0.06) * (colors === palettes.paper ? 0.45 : 1);
    pen.fillStyle = glow;
    pen.fillRect(0, 0, w, h);
    pen.globalAlpha = 1;
  }
  function pick(x: number, y: number) {
    return view.regions?.pick(
      (2 * x) / w - 1,
      1 - (2 * y) / h,
      uni.uMorph.value,
      view.camera,
      view.globe,
    );
  }
  return { pen, uni, palette, render, position, size, pick, paint: view.regions?.paint };
}
