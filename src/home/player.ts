import { Color, Vector3 } from "three";
import { drawDemand } from "./demand";
import { createEarth } from "./earth";
import {
  cities,
  duration,
  hub,
  locations,
  markers,
  mix,
  mod,
  type Place,
  pose,
  rad,
  sceneAt,
  scenes,
  smooth,
  unit,
} from "./scenes";
import { clock, drawClocks, drawOrbit } from "./sky";
import { type Palette, palettes } from "./themes";
import { drawTravel } from "./travel";

declare const __INDIA_INTERNET__: [number, number][];

export async function makePlayer(host: HTMLElement, canvas: HTMLCanvasElement, embedded: boolean) {
  const view = await createEarth(host);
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
    ratio = 1,
    mobile = false,
    cinema = false,
    centerX = 0,
    centerY = 0,
    radius = 1,
    cameraDist = 0,
    projection = 1;
  function size(wide: boolean) {
    cinema = wide;
    w = host.clientWidth;
    h = host.clientHeight;
    mobile = w <= 860 && !embedded;
    // Bound the framebuffer on high-DPI displays.
    ratio = Math.min(devicePixelRatio, 2, Math.sqrt(3200000 / (w * h)));
    canvas.width = ratio * w;
    canvas.height = ratio * h;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    view.renderer.setPixelRatio(ratio);
    view.renderer.setSize(w, h);
  }
  function position(lon: number, lat: number, elevation = 0) {
    const lonR = lon * rad,
      latR = lat * rad;
    const a = smooth(projection),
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
  const pt = (x: number, y: number, r: number, color: string) => {
    pen.fillStyle = color;
    pen.beginPath();
    pen.arc(x, y, r, 0, Math.PI * 2);
    pen.fill();
  };
  function marker(P: number[], ink: string, alpha: number, t: number, s: number) {
    const [x, y, v] = P;
    if (!v) return;
    pen.save();
    pen.globalAlpha = alpha * v;
    pen.shadowBlur = 9;
    pen.shadowColor = ink;
    pt(x, y, 4.6 * s, ink);
    pen.shadowBlur = 0;
    pt(x, y, 2.2 * s, "#fff");
    const f = mod(t, 1.5) / 1.5;
    pen.globalAlpha *= 1 - f;
    pen.lineWidth = 1.3;
    pen.strokeStyle = ink;
    pen.beginPath();
    pen.arc(x, y, s * (6 + f * 14), 0, Math.PI * 2);
    pen.stroke();
    pen.restore();
  }
  function label(place: Place, alpha: number, t: number, side = 1) {
    const P = position(place[1], place[2], 0.15),
      [x, y, v] = P;
    if (v * alpha < 0.01) return;
    const factor = Math.max(0.78, Math.min(1.55, w / 1300)),
      dx = radius * (mobile ? 0.19 : 0.25),
      dy = radius * (mobile ? 0.14 : 0.18);
    const s = x + side * (dx + dy) > w - 95 ? -1 : side;
    let by = y - dy,
      ex = x + s * (dx + dy);
    const txt = place[0],
      fs = Math.round(17 * factor);
    pen.save();
    pen.globalAlpha = alpha * v;
    pen.font = `560 ${fs}px Geist, sans-serif`;
    const width = pen.measureText(txt).width;
    if (ex + width + 28 > w && s > 0) ex = w - width - 28;
    if (ex - width - 20 < 0 && s < 0) ex = width + 20;
    pen.lineWidth = 1.15;
    pen.strokeStyle = "rgba(255,243,210,.81)";
    pen.beginPath();
    pen.moveTo(x, y);
    pen.lineTo(x + s * dy, by);
    pen.lineTo(ex, by);
    pen.stroke();
    pen.shadowColor = "#03070d";
    pen.shadowBlur = 6;
    pen.fillStyle = "#fff";
    pen.textAlign = s > 0 ? "left" : "right";
    pen.textBaseline = "middle";
    for (let i = 0; i < 3; i++) pen.fillText(txt, ex + s * 8, by);
    pen.restore();
    marker(P, "#ffb44d", alpha, t, factor);
  }
  function routes(op: number, t: number) {
    if (op < 0.005) return;
    const s = mobile ? 0.7 : Math.max(0.7, Math.min(1.4, w / 1450));
    const V = (p: Place) => [
      Math.cos(rad * p[2]) * Math.cos(rad * p[1]),
      Math.cos(rad * p[2]) * Math.sin(rad * p[1]),
      Math.sin(rad * p[2]),
    ];
    const A = V(hub);
    const full = smooth(projection),
      gold = colors?.secondary ?? "#ffbc5f";
    for (let j = 0; j < cities.length; j++) {
      const p = cities[j],
        B = V(p);
      const angle = Math.acos(A.reduce((sum, f, k) => sum + f * B[k], 0));
      const v = t < 13 ? 1 : unit((t - 13.72 - j * 0.111) / 1.08);
      const points: number[][] = [];
      for (let n = 0; n <= 90; n++) {
        const f = n / 90;
        const a = Math.sin((1 - f) * angle) / Math.sin(angle),
          b = Math.sin(f * angle) / Math.sin(angle);
        const [X, Y, Z] = A.map((e, k) => e * a + B[k] * b);
        const alt = Math.sin(f * Math.PI) * Math.min(5.5, angle * 5.2);
        const arc = Math.sin(f * Math.PI) * [3.8, 8, 1.2, 5.6, 12.7, 8, -2.8][j];
        points.push(position(Math.atan2(Y, X) / rad, Math.asin(Z) / rad + arc, alt + 0.1));
      }
      pen.save();
      const ink = j % 3 === 0 ? gold : (colors?.route ?? "#73dcff");
      function trail(start: number, finish: number, width: number, opacity: number, col: string) {
        let last = false;
        pen.strokeStyle = col;
        pen.lineWidth = width;
        pen.globalAlpha = opacity * op;
        pen.beginPath();
        for (let k = start; k <= finish; k++) {
          const [x, y, vis] = points[k];
          if (vis > 0.04) {
            if (last) pen.lineTo(x, y);
            else pen.moveTo(x, y);
          }
          last = vis > 0.04;
        }
        pen.stroke();
      }
      const extent = Math.trunc(90 * v);
      pen.lineCap = "round";
      trail(0, extent, 4.8 * s, 0.13, ink);
      trail(0, extent, 1.55 * s, 0.95, ink);
      const k = Math.trunc(90 * mod(0.415 * t + 0.183 * j, 1));
      const head = v < 1 ? extent : k;
      const [x, y, vis] = points[head];
      trail(Math.max(0, head - 12), head, 2.4 * s, 0.96, "#fff9de");
      pen.globalAlpha = op * vis;
      pen.shadowColor = ink;
      pen.shadowBlur = 11;
      pt(x, y, 3.3 * s, "#fff");
      pen.restore();
      if (v > 0.96) marker(points[90], ink, op, t + j * 0.25, s * 0.81);
    }
    const [hx, hy, hv] = position(hub[1], hub[2], 0.12);
    marker([hx, hy, hv], gold, op, t, s * 1.35);
    pen.save();
    pen.globalAlpha = op * hv;
    pen.textAlign = "center";
    pen.textBaseline = "top";
    pen.fillStyle = "#fff";
    pen.font = `560 ${Math.max(12, Math.round(16 * s))}px Geist`;
    pen.shadowColor = "#03070c";
    pen.shadowBlur = 5;
    for (let i = 0; i < 3; i++)
      pen.fillText(
        "Mumbai",
        hx - (mobile ? 11 : 16) * s,
        hy + (mobile ? 19 + 14 * (1 - full) : 19) * s,
      );
    pen.restore();
  }
  function ramp(alpha: number) {
    if (alpha < 0.005) return;
    const lineW = Math.min(170, w * 0.34),
      y = embedded ? h * 0.907 : mobile ? h * 0.635 : h * (cinema ? 0.752 : 0.807),
      x = centerX - lineW / 2;
    pen.save();
    pen.globalAlpha = alpha;
    pen.font = `500 ${mobile ? 11 : 13}px Geist`;
    const paper = colors === palettes.paper;
    pen.fillStyle = paper ? palettes.paper.text : "#e3eee9";
    pen.textAlign = "center";
    pen.shadowBlur = 5;
    pen.shadowColor = paper ? palettes.paper.sky : "#07171e";
    pen.fillText("Forest cover  ·  2020  ·  FAO / World Bank", centerX, y - 13);
    const g = pen.createLinearGradient(x, 0, x + lineW, 0);
    g.addColorStop(0, "#788a57");
    g.addColorStop(0.45, "#33cb91");
    g.addColorStop(1, "#064346");
    pen.fillStyle = g;
    pen.fillRect(x, y, lineW, 5);
    pen.fillStyle = paper ? palettes.paper.text : "#d2e8eb";
    pen.fillText("0%", x - 18, y + 6);
    pen.fillText("100%", x + 26 + lineW, y + 6);
    pen.restore();
  }
  function draw(t: number, turn = 0, tilt = 0) {
    const poseNow = pose(t);
    const {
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
      alpha,
      night,
    } = poseNow;
    const { key, start } = scenes[sceneAt(t)];
    const seconds = t - start;
    const strength = (name: string) => (key === name ? alpha : 0);
    const utc = 9 + seconds * 1.35;
    projection = morph;

    const a = smooth(morph);
    centerX = mobile || cinema ? w * 0.5 : w * 0.718;
    const compact = cinema && !mobile && w <= 1080;
    centerY = mobile ? h * (0.467 - 0.019 * dat) : h * (compact ? 0.54 : cinema ? 0.566 : 0.46);
    const baseR = mobile ? Math.min(w * 0.409, h * 0.158) : Math.min(w * 0.225, h * 0.33);
    radius =
      (cinema ? (mobile ? baseR * 1.018 : Math.min(w * 0.26, h * 0.288)) : baseR) *
      z *
      (1 - 0.055 * dat);
    if (cinema && !mobile) radius = Math.min(radius, h * (compact ? 0.235 : 0.267));
    if (mobile) radius = Math.min(radius, h * 0.174);
    if (embedded) {
      radius = Math.min(w, h) * 0.395 * z;
      centerX = w * 0.5;
      centerY = h * 0.483;
    }
    const flatWidth = embedded
      ? Math.min(w * 0.95, h * 1.6)
      : mobile
        ? Math.min(w * 0.926, h * 0.66)
        : cinema
          ? Math.min(w * 0.67, h * 0.801)
          : Math.min(w * 0.483, h * 0.997);
    const lens = (h * 0.5) / Math.tan(25 * rad);
    const sphereDist = 50 * Math.sqrt(1 + (lens / radius) ** 2);
    const flatDist = (lens * Math.PI * 100) / flatWidth;
    cameraDist = mix(flatDist, sphereDist, a);
    const cam = view.camera;
    cam.position.set(0, 0, cameraDist);
    cam.lookAt(0, 0, 0);
    cam.setViewOffset(w, h, w / 2 - centerX, h / 2 - centerY, w, h);
    cam.updateMatrixWorld();
    view.globe.rotation.set((y + tilt * a) * rad, (-x + turn * a) * rad, 0, "XYZ");
    uni.uMorph.value = morph;
    uni.uTime.value = t;
    uni.uWeights.value.set(weights[0], weights[1], weights[2]);
    uni.uForest.value = dat;
    uni.uOrbit.value = arc + city + night;
    uni.uAfterDark.value = Math.max(city, night, strength("daylight"));
    uni.uQuiz.value = quiz;
    uni.uRelief.value = relief;
    uni.uExtrudeHeight.value = relief * 0.34;
    uni.uBlueprint.value = blueprint;
    uni.uSolarLongitude.value = (12 - utc) * 15 * rad;
    uni.uDaylight.value = strength("daylight");
    uni.uContours.value = strength("contours");
    uni.uDots.value = strength("dots");
    uni.uDotColumns.value = 2 * Math.round(Math.max(48, Math.min(126, flatWidth / 9)));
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
    const max = Math.max(...weights);
    if (max > 0.5 && timeline < 0.1)
      label(locations[weights.indexOf(max)], smooth((max - 0.5) * 2), t);
    routes(arc, key === "orbit" ? t - duration : t);
    ramp(dat);
    cityLights(city, t);
    showYears(timeline, t);
    quizCue(quiz, t);
    if (alpha > 0) {
      drawTravel(pen, position, radius, key, alpha, seconds);
      if (key === "columns" || key === "heatmap")
        drawDemand(pen, position, radius, strength("columns"), strength("heatmap"), seconds);
      if (key === "clocks") drawClocks(pen, position, centerX, centerY, flatWidth, alpha, seconds);
      if (key === "orbit") drawOrbit(pen, position, radius, alpha, seconds);
      if (key === "daylight") legend(`Equinox   ·   ${clock(utc)} UTC`, alpha);
      if (key === "columns") legend("Sample orders by city", alpha);
      if (key === "heatmap")
        legend("Sample order density", alpha, [
          "#3e4bde",
          "#00d9f5",
          "#9d70ef",
          "#ff5b56",
          "#ffe38c",
        ]);
      if (key === "contours")
        legend("Andes   ·   Relative elevation", alpha, [
          "#0c3948",
          "#13a791",
          "#ff9c40",
          "#ffe8bb",
        ]);
      if (key === "orbit") legend("Simulated orbit   ·   1,000 km", alpha);
    }
  }

  function legend(title: string, alpha: number, colors?: string[]) {
    const s = Math.max(0.74, Math.min(radius / 230, 1.58));
    pen.save();
    pen.globalAlpha = alpha;
    pen.translate(centerX, centerY + radius * (colors ? 0.59 : 0.7));
    pen.scale(s, s);
    pen.textAlign = "center";
    pen.fillStyle = "#fff";
    pen.font = "570 17px Geist";
    pen.shadowColor = "#00050e";
    pen.shadowBlur = 6;
    pen.strokeStyle = "#020915a1";
    pen.lineWidth = 3;
    pen.lineJoin = "round";
    pen.strokeText(title, 0, 0);
    pen.fillText(title, 0, 0);
    if (colors) {
      pen.font = "510 14px Geist";
      pen.fillText("Low", -81, 24);
      pen.fillText("High", 81, 24);
      const g = pen.createLinearGradient(-53, 0, 53, 0);
      for (const [i, color] of colors.entries()) g.addColorStop(i / (colors.length - 1), color);
      pen.fillStyle = g;
      pen.fillRect(-53, 15, 106, 5);
    }
    pen.restore();
  }
  function cityLights(alpha: number, t: number) {
    if (alpha < 0.01) return;
    const fs = mobile ? 12 : Math.max(12, Math.min(18, Math.round(radius * 0.052)));
    markers.forEach((place, i) => {
      const P = position(place[1], place[2], 0.14);
      const [x, y, v] = P;
      const a = alpha * v * smooth((t - 21.85 - 0.24 * i) / 0.52);
      if (a < 0.01) return;
      const left = i < 2;
      const ink =
        colors === palettes.paper
          ? i === 3
            ? "#ffe596"
            : "#ff996d"
          : i === 3
            ? (colors?.secondary ?? "#ffc574")
            : (colors?.route ?? "#7deaff");
      marker(P, ink, a, t + i * 0.3, fs / 13);
      pen.save();
      pen.globalAlpha = a;
      pen.font = `550 ${fs}px Geist`;
      const dx = left ? -1 : 1,
        dy = (i === 1 || i === 4 ? 1 : -1) * fs * (i === 2 ? 3.7 : 1.55);
      const x2 = x + dx * fs * 1.6;
      pen.textBaseline = "middle";
      pen.textAlign = left ? "right" : "left";
      pen.strokeStyle = ink;
      pen.beginPath();
      pen.moveTo(x, y);
      pen.lineTo(x2, y + dy);
      pen.lineTo(x2 + dx * fs * 0.52, y + dy);
      pen.stroke();
      pen.fillStyle = "#fff";
      pen.shadowBlur = 6;
      pen.shadowColor = "#010712";
      const tx = left
        ? Math.max(pen.measureText(place[0]).width + 5, x2 - fs)
        : Math.min(w - pen.measureText(place[0]).width - 5, x2 + fs);
      for (let n = 0; n < 3; n++) pen.fillText(place[0], tx, y + dy);
      pen.restore();
    });
  }
  function showYears(alpha: number, t: number) {
    if (alpha < 0.01) return;
    const series = __INDIA_INTERNET__;
    const n = unit((t - 28.14) / 3.17) * (series.length - 1);
    const [year, value] = series[Math.floor(n)];
    const s = Math.max(0.56, Math.min(radius / 255, 1.55));
    pen.save();
    pen.globalAlpha = alpha;
    pen.translate(centerX, centerY + radius * 0.607);
    pen.scale(s, s);
    pen.shadowColor = "#020b14";
    pen.shadowBlur = 8;
    pen.textAlign = "center";
    pen.fillStyle = "#fff";
    pen.font = "520 20px Geist";
    pen.fillText("Internet use in India", 0, -28);
    pen.font = "590 35px Geist";
    pen.fillText(`${year}   ·   ${value.toFixed(1)}%`, 0, 7);
    pen.beginPath();
    series.forEach((row, i) => {
      const x = (i / 7 - 0.5) * 208,
        y = 62 - row[1] * 0.6;
      if (i === 0) pen.moveTo(x, y);
      else pen.lineTo(x, y);
    });
    pen.strokeStyle = "#ffffff60";
    pen.lineWidth = 2;
    pen.stroke();
    pen.save();
    pen.beginPath();
    pen.rect(-106, 16, 2 + (208 * n) / 7, 52);
    pen.clip();
    pen.beginPath();
    series.forEach((row, i) => {
      pen.lineTo((i / 7 - 0.5) * 208, 62 - row[1] * 0.6);
    });
    pen.strokeStyle = colors?.accent ?? "#7edfff";
    pen.lineWidth = 3;
    pen.stroke();
    pen.restore();
    pt((Math.floor(n) / 7 - 0.5) * 208, 62 - value * 0.6, 5, "#fff");
    pen.restore();
  }
  function quizCue(alpha: number, t: number) {
    if (alpha < 0.01) return;
    const reveal = t >= 45.45;
    const count = Math.ceil(Math.min(3, 45.45 - t));
    pen.save();
    pen.globalAlpha = alpha;
    pen.fillStyle = reveal ? "#ffcd68" : "white";
    pen.shadowBlur = 12;
    pen.shadowColor = "#000916";
    pen.textAlign = "center";
    pen.font = `570 ${Math.max(15, Math.round(radius * (reveal ? 0.125 : 0.092)))}px Geist`;
    for (let n = 0; n < 3; n++)
      pen.fillText(
        reveal ? "Australia" : `Name this country  ·  ${count}`,
        centerX,
        centerY + radius * 0.688,
      );
    pen.restore();
  }
  function hit(x: number, y: number) {
    const b = host.getBoundingClientRect();
    return (
      projection > 0.6 && Math.hypot(x - b.left - centerX, y - b.top - centerY) <= radius * 1.12
    );
  }
  return {
    draw,
    palette,
    size,
    hit,
    get radius() {
      return radius;
    },
  };
}
