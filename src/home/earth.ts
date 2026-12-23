import type { Feature } from "geojson";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import { SPHERE_RADIUS, starFragmentShader, starVertexShader, vertexShader } from "../lib/shaders";
import { regionAtlas } from "./regions";
import { ids } from "./scenes";

declare const __FOREST_COVER__: Record<string, number>;
function pathFor(f: Feature) {
  const geo = f.geometry;
  if (geo.type !== "MultiPolygon" && geo.type !== "Polygon") throw Error("Missing polygon");
  const out = new Path2D();
  for (const polygon of geo.type === "MultiPolygon" ? geo.coordinates : [geo.coordinates]) {
    for (const ring of polygon) {
      let last = ring[0][0];
      const coords = ring.map(([a, b]) => {
        if (f.id !== "010") a += Math.round((last - a) / 360) * 360;
        last = a;
        return [((180 + a) / 360) * 4096, ((90 - b) / 180) * 2048];
      });
      for (const dx of [-4096, 0, 4096]) {
        if (dx && coords.every(([x]) => x + dx < 0 || x + dx > 4096)) continue;
        coords.forEach(([x, y], i) => {
          if (i) out.lineTo(x + dx, y);
          else out.moveTo(x + dx, y);
        });
        out.closePath();
      }
    }
  }
  return out;
}

// Two atlases share the equirectangular UVs of the library's morph shader.
// Land, borders and forest percentage occupy separate channels of the first.
async function countryMasks(thematic: boolean) {
  const response = await fetch("/vendor/data/countries-110m.json");
  if (!response.ok) throw Error("Unable to load boundaries");
  const topology: Topology = await response.json();
  const collection = feature(topology, topology.objects.countries);
  if (collection.type !== "FeatureCollection") throw Error("Expected country collection");
  const forest: Record<string, number> = { ...__FOREST_COVER__ };
  forest["250"] = forest.FR;
  forest["578"] = forest.NO;
  const world = document.createElement("canvas");
  world.width = 4096;
  world.height = 2048;
  const c = world.getContext("2d")!;
  c.fillStyle = "#000";
  c.fillRect(0, 0, 4096, 2048);
  const shapes = collection.features.map((f) => ({ id: String(f.id), path: pathFor(f) }));
  if (shapes.length < 160) throw Error("Missing world topology");
  for (const f of shapes) {
    const n = forest[f.id];
    c.fillStyle = `rgb(255,0,${n == null ? 0 : Math.round(5 + n * 2.5)})`;
    c.fill(f.path);
  }
  c.globalCompositeOperation = "lighter";
  c.lineWidth = 1.22;
  c.lineJoin = "round";
  c.strokeStyle = "rgb(0,144,0)";
  for (const f of shapes) c.stroke(f.path);

  const spots = document.createElement("canvas");
  spots.width = 4096;
  spots.height = 2048;
  const o = spots.getContext("2d")!;
  o.fillStyle = "#000";
  o.fillRect(0, 0, 4096, 2048);
  if (thematic) {
    const regions = regionAtlas(o, shapes);
    return { map: new THREE.CanvasTexture(world), spots: regions.spots, regions };
  }
  for (const [i, id] of ids.entries()) {
    const j = i % 3;
    const f = shapes.find((f) => f.id === id)!,
      color = ["#b00000", "#00b000", "#0000b0"][j];
    o.shadowBlur = 23;
    o.shadowColor = color;
    o.fillStyle = color;
    o.fill(f.path);
    o.shadowBlur = 0;
    o.lineJoin = "round";
    o.lineWidth = 3.1;
    o.strokeStyle = ["#ff0000", "#00ff00", "#0000ff"][j];
    o.stroke(f.path);
  }

  return { map: new THREE.CanvasTexture(world), spots: new THREE.CanvasTexture(spots) };
}
const surfaceShader = `
 uniform float uMorph;
 uniform float uTime;
 uniform sampler2D uTexture;
 uniform sampler2D uDataTexture;
 varying vec2 vUv;
 varying vec3 vNormal;
 varying vec3 vPosition;
 uniform mat4 modelViewMatrix;
 uniform mat3 normalMatrix;
 uniform sampler2D uMapInfo;
 uniform sampler2D uSpots;
 #ifdef THEMATIC
   uniform sampler2D uRegionColors;
   vec4 regionColor(vec2 uv) {
     vec2 code=floor(texture2D(uSpots,uv).rg*255.+.5);
     vec4 ink=texture2D(uRegionColors,vec2((code.r+.5)/256.,.5));
     if(mod(code.r*103.,256.)!=code.g || length(ink.rgb)==0.) return vec4(.31,.29,.28,0.);
     return ink;
   }
 #endif
 uniform sampler2D uLights;
 uniform vec3 uWeights;
 uniform float uForest;
 uniform float uOrbit;
 uniform float uRelief;
 uniform float uBlueprint;
 uniform float uQuiz;
 uniform float uDaylight;
 uniform float uSolarLongitude;
 uniform float uContours;
 uniform float uDots;
 uniform float uDotColumns;
 uniform bool uCustomPalette;
 uniform bool uPaper;
 uniform float uAfterDark;
 uniform vec3 uSea;
 uniform vec3 uLand;
 uniform vec3 uHalo;
 uniform vec3 uAccent;
 void main(){
   vec3 norm=normalize(normalMatrix*vNormal);
   vec3 p=(modelViewMatrix*vec4(vPosition,1.)).xyz;
   float facing=max(0.,dot(norm,normalize(-p)));
   float t=smoothstep(.0,1.,uMorph);
   vec3 info=texture2D(uMapInfo,vUv).rgb;
   vec3 sat=texture2D(uTexture,vUv).rgb;
   vec3 night=texture2D(uLights,vUv).rgb;
   vec3 spot=texture2D(uSpots,vUv).rgb;
   float terrain=dot(sat,vec3(.315,.62,.065));
   float sun=dot(norm,normalize(vec3(-.69,.67,.085)));
   float day=mix(.53,smoothstep(-.52,.68,sun),t);
   vec3 sea=mix(vec3(.012,.036,.082),vec3(.032,.153,.31),day)+sat*vec3(.08,.14,.19);
   vec3 rock=mix(vec3(.044,.075,.132),vec3(.083,.203,.32),day)+sat*vec3(.28,.39,.39)*(.50+day*1.25);
   if(uCustomPalette){
     sea=uSea*(.88+.34*day)+terrain*.055;
     rock=uLand*(.67+.55*day)+terrain*.4;
     if(uPaper){
       sea=uSea*(.84+.16*day);
       rock=uLand*(.74+.28*day)+terrain*.18;
     }
   }
   vec3 col=mix(sea,rock,info.r);
   col+=vec3(.65,.83,1.)*pow(max(terrain-.53,0.),1.8)*day;
   float lit=max(0.,dot(night,vec3(.34,.58,.08))-.072)*1.07;
   col+=vec3(1.,.775,.455)*pow(lit,1.06)*(1.-day*.88)*.99;
   col+=info.g*vec3(.47,.67,.90)*(.29+.18*day);
   // India and Australia share red, separated by the equator.
   float sig=dot(uWeights,spot*vec3(step(.50,vUv.y),1.,1.))+uQuiz*spot.r*(1.-step(.50,vUv.y));
   float weight=dot(uWeights,vec3(1.))+uQuiz;
   float outline=smoothstep(.69,.98,sig/max(.001,weight))*weight;
   float activeMask=smoothstep(.595,.687,sig/max(.001,weight))*weight;
   vec3 gold=vec3(1.,.465,.074)+vec3(.1,.45,.28)*terrain+night*.49;
   col=mix(col,gold,.78*activeMask)+vec3(.91,.42,.085)*sig*.34;
   col+=vec3(.68,.77,.56)*outline;
   if(uPaper)col=mix(col,uAccent+vec3(.14,.11,.08)*terrain,activeMask*.81);
   vec3 nocturne=mix(vec3(.015,.033,.075),vec3(.052,.109,.203)+sat*.125,info.r);
   nocturne+=vec3(1.,.72,.38)*pow(lit,1.08)*1.12+info.g*vec3(.09,.132,.188);
   if(uCustomPalette){
     float illumination=mix(1.,.78+.38*day,t);
     nocturne=mix(uSea,uLand+terrain*.16,info.r)*illumination;
     nocturne+=vec3(1.,.79,.51)*pow(lit,1.08)*1.23+info.g*uHalo*.24;
     if(uPaper){
       nocturne=mix(uSea,uLand,info.r)*mix(1.,.85+.22*day,t);
       nocturne+=(.16*terrain-.055)*info.r+info.g*.18;
       nocturne+=vec3(.44,.36,.25)*lit;
       vec3 dark=mix(vec3(.12,.106,.091),vec3(.255,.207,.185)+terrain*.14,info.r);
       dark+=vec3(1.,.79,.51)*pow(lit,1.08)*1.23+info.g*.105;
       nocturne=mix(nocturne,dark,uAfterDark);
     }
   }
   col=mix(col,nocturne,uOrbit);
   float shade=clamp((info.b-.0196)*1.02,0.,1.);
   vec3 foliage=mix(vec3(.47,.54,.34),vec3(.20,.794,.567),smoothstep(.0,.48,shade));
   foliage=mix(foliage,vec3(.01,.265,.27),smoothstep(.45,.94,shade));
   if(info.b<.01)foliage=vec3(.235,.30,.37);
   col=mix(col,(foliage*(.91+terrain*.20)-info.g*.10),uForest*info.r*.98);
   vec2 lines=vUv*vec2(24.,12.);
   vec2 d=abs(fract(lines-.5)-.5)/max(fwidth(lines),vec2(.0001));
   float grid=1.-smoothstep(.08,.79,min(d.x,d.y));
   vec3 gridInk=uCustomPalette ? (uPaper ? -uHalo : uHalo) : vec3(.35,.65,.95);
   col+=gridInk*grid*(.074+.15*uOrbit)*(1.-info.r*.71);
   if(uRelief>0.){
     float height=texture2D(uDataTexture,vUv).r;
     vec3 stone=mix(vec3(.056,.24,.253),vec3(.785,.499,.255),smoothstep(.15,.43,height));
     stone=mix(stone,vec3(.993,.968,.87),smoothstep(.38,.60,height));
     vec3 surface=normalize(cross(dFdx(p),dFdy(p)));
     float shade3d=max(0.,dot(surface,normalize(vec3(-.72,.59,.5))));
     col=mix(col,mix(sea,stone*(.54+shade3d*.88),info.r),uRelief);
   }
   if(uBlueprint>0.){
     vec2 fine=abs(fract(lines*3.-.5)-.5)/max(fwidth(lines*3.),vec2(.0001));
     float mesh=1.-smoothstep(.09,.85,min(fine.x,fine.y));
     float scan=exp(-92.*abs(vUv.y-.5-.40*sin(uTime*1.68)));
     vec3 paper=mix(vec3(.014,.057,.14),vec3(.035,.22,.38),info.r);
     paper+=vec3(.13,.74,1.)*(info.g*1.6+grid*.43+mesh*.108+scan*.45);
     if(uCustomPalette){
       paper=mix(uSea,uLand,info.r)+(uPaper?-uHalo:uAccent)*(info.g*1.6+grid*.43+mesh*.108+scan*.45);
     }
     col=mix(col,paper,uBlueprint);
   }
   if(uDaylight>0.){
     // At equinox the sun is over the equator. Rotate it relative to
     // the geographic coordinates so dragging the globe preserves local time.
     float light=cos((vUv.x-.5)*6.2831853-uSolarLongitude)*cos((vUv.y-.5)*3.14159265);
     float daylight=smoothstep(-.095,.205,light);
     vec3 clearSky=mix(vec3(.019,.22,.46),sat*1.25+vec3(.11,.19,.16),info.r);
     vec3 earth=mix(nocturne,clearSky*(.67+.55*max(0.,light)),daylight);
     earth+=vec3(1.,.48,.185)*(.55*exp(-abs(light)*13.)+.24*exp(-abs(light)*59.));
     col=mix(col,earth,uDaylight);
   }
   if(uContours>0.){
     float level=texture2D(uDataTexture,vUv,1.35).r;
     float steps=level*13.;
     float stroke=abs(fract(steps+.5)-.5)/max(.002,fwidth(steps));
     float line=(1.-smoothstep(.06,.68,stroke))*smoothstep(.015,.055,level);
     vec3 band=mix(vec3(.03,.16,.22),vec3(.04,.63,.54),smoothstep(.04,.26,level));
     band=mix(band,vec3(1.,.62,.24),smoothstep(.26,.65,level));
     band=mix(band,vec3(1.,.91,.73),smoothstep(.62,.85,level));
     band+=line*vec3(.45,.7,.63)*.92;
     vec3 water=vec3(.012,.036,.088)+grid*vec3(.01,.048,.075);
     col=mix(col,mix(water,band,info.r),uContours);
   }
   if(uDots>0.){
     vec2 count=vec2(uDotColumns,uDotColumns*.5);
     vec2 point=(floor(vUv*count)+.5)/count;
     float land=texture2D(uMapInfo,point).r;
     float ring=length(fract(vUv*count)-.5);
     float edge=min(.2,fwidth(ring)*.55);
     float spotSize=mix(.08,.375,land);
     float dotMask=1.-smoothstep(spotSize-edge,spotSize+edge,ring);
     float wave=exp(-19.*abs(point.x-fract(uTime*.24)));
     vec3 ink=mix(vec3(.24,.56,1.),vec3(.42,.98,.92),point.x);
     ink=mix(ink,vec3(.96,1.,1.),wave);
     vec3 pattern=vec3(.0196,.0314,.0549)+dotMask*mix(vec3(.05,.13,.22),ink,land);
     if(uCustomPalette)pattern=mix(uSea,mix(uAccent,uPaper?vec3(.13):vec3(1.),wave),dotMask*land);
     col=mix(col,pattern,uDots);
   }
   #ifdef THEMATIC
     // Filter colours after decoding. Blending country IDs would invent
     // unrelated neighbours along borders during the projection change.
     vec2 offset=min(fwidth(vUv)*.23,vec2(.0025,.005));
     vec4 ink=(regionColor(vUv+offset)+regionColor(vUv-offset)
              +regionColor(vUv+vec2(offset.x,-offset.y))
              +regionColor(vUv+vec2(-offset.x,offset.y)))*.25;
     vec3 fill=ink.rgb;
     fill*=.94+terrain*.20;
     col=mix(col,fill+info.g*mix(-.27,.85,ink.a),info.r);
   #endif
   float rim=1.-facing;
   col*=mix(1.,.62+.38*smoothstep(-.05,.54,facing),t);
   if(uCustomPalette){
     col+=t*uHalo*pow(rim,2.25)*(.22+day*.73);
     col+=t*(uPaper?vec3(.46):uAccent)*pow(rim,8.)*(.35+day*.67);
   }else{
     col+=t*vec3(.079,.32,.71)*pow(rim,2.25)*(.4+day*1.1);
     col+=t*vec3(.294,.71,1.)*pow(rim,8.)*(.44+day*.85);
   }
   gl_FragColor=vec4(col,1.);

 }`;
function starField() {
  const starCount = 3000;
  const starsGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(starCount * 3);
  const sizes = new Float32Array(starCount);
  const phases = new Float32Array(starCount);

  for (let i = 0; i < starCount; i++) {
    const r = 300 + Math.random() * 300;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    sizes[i] = 0.5 + Math.random() * 1.5;
    phases[i] = Math.random() * Math.PI * 2;
  }

  starsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  starsGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  starsGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  const starsMat = new THREE.ShaderMaterial({
    vertexShader: starVertexShader,
    fragmentShader: starFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uTwinkle: { value: 0 },
      uOpacity: { value: 1.0 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  return new THREE.Points(starsGeo, starsMat);
}
// The home film has its own camera and overlays. Use Gralobe’s actual
// vertex shader for projection and height, without a second animation loop.
export async function createEarth(host: HTMLElement, thematic = false) {
  const loader = new THREE.TextureLoader().setPath("/vendor/textures/");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  const [day, night, topo, masks] = await Promise.all([
    loader.loadAsync("earth-blue-marble.jpg"),
    loader.loadAsync("earth_lights_2048.png"),
    loader.loadAsync("earth-topology.png"),
    countryMasks(thematic),
  ]);
  day.anisotropy = night.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05080e);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
  const uniforms = {
    uMorph: { value: 1 },
    uTime: { value: 0 },
    uParchment: { value: 0 },
    uExtremeParchment: { value: 0 },
    uTexture: { value: day },
    uDataTexture: { value: topo },
    uLights: { value: night },
    uMapInfo: { value: masks.map },
    uSpots: { value: masks.spots },
    uDataOverlay: { value: 1 },
    uExtrudeHeight: { value: 0 },
    uWeights: { value: new THREE.Vector3() },
    uForest: { value: 0 },
    uOrbit: { value: 0 },
    uRelief: { value: 0 },
    uBlueprint: { value: 0 },
    uQuiz: { value: 0 },
    uDaylight: { value: 0 },
    uSolarLongitude: { value: 0 },
    uContours: { value: 0 },
    uDots: { value: 0 },
    uDotColumns: { value: 120 },
    uCustomPalette: { value: false },
    uPaper: { value: false },
    uAfterDark: { value: 0 },
    uSea: { value: new THREE.Color() },
    uLand: { value: new THREE.Color() },
    uHalo: { value: new THREE.Color() },
    uAccent: { value: new THREE.Color() },
  };
  const geo = new THREE.PlaneGeometry(
    2 * Math.PI * SPHERE_RADIUS,
    Math.PI * SPHERE_RADIUS,
    320,
    160,
  );
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: surfaceShader,
    defines: thematic ? { THEMATIC: 1 } : {},
    uniforms: masks.regions
      ? { ...uniforms, uRegionColors: { value: masks.regions.colors } }
      : uniforms,
    side: THREE.DoubleSide,
  });
  const globe = new THREE.Mesh(geo, material);
  const stars = starField();
  scene.add(globe, stars);
  host.replaceChildren(renderer.domElement);
  return { renderer, scene, globe, camera, stars, uniforms, regions: masks.regions };
}
