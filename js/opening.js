// 開場畫面：「七日彩窗」。先只有書名和七塊玻璃，點一下之後 enter() 讓出位置給章節
import { T, G, rig, camera, view, tween, wait, bg, onUpdate, clamp, lerp, flash, lampA, lampB, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH, texOf, makeWater, ripple, beam } from './world.js';
import { newCanvas, rng } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, VOID, begin } from './stagecraft.js';
import { play, setMood } from './audio.js';

const TXT = '創世記', { uTime } = shared, B0 = [-9, 9, -3, 4];
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: 0, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TXT].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  out.w = vertical ? W : W * 3 + gap * 2; out.h = vertical ? H * 3 + gap * 2 : H; return out;
}
// ═════════ 七日彩窗：七塊玻璃一天一天亮起來，光落在地上 ═════════
const hexv = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// 每一天的圖案：給 (x,y) ∈ [-1,1]×[0,1]（y 向上），回傳 [區塊編號, 顏色]；玻璃的鉛線會沿著區塊邊緣走
const DAYS = [
  (x, y, a) => { const dy = (y - 0.5) * a, an = Math.atan2(dy, x + 0.02), q = Math.hypot(x, dy); if (q < 0.3) return [1, '#fff6d0']; if (x > 0) return [2 + Math.floor((an + 1.6) * 2.6), ['#1a2c7c', '#2a1f6a', '#14225c'][Math.floor((an + 1.6) * 2.6) % 3]]; const k = Math.floor(((an < 0 ? an + 6.283 : an) - 1.57) * 2.9); return [20 + k, ['#ffd45c', '#fff0b0', '#ffb83c'][(k + 9) % 3]]; },
  (x, y) => { const w = y - 0.42 - Math.sin(x * 4) * 0.05, c = y - 0.7 - Math.cos(x * 5 + 1) * 0.045; if (w < -0.26) return [1, '#123c8a']; if (w < -0.12) return [2, '#1f62b4']; if (w < 0) return [3, '#4fa4d8']; if (c < 0) return [4, '#f4f7ff']; if (c < 0.13) return [5, '#8fd0ee']; return [6, '#3f8fd6']; },
  (x, y, a) => { const t = (y - 0.64) * a, q = Math.hypot(x * 1.05, t); for (const [i, j] of [[-0.36, 0.1], [0.3, 0.24], [0.02, -0.18], [-0.05, 0.42], [0.42, -0.14]]) if (Math.hypot(x - i, t - j) < 0.13) return [9, '#e8402c']; if (q < 0.74) return [1, '#2f9a48']; if (Math.abs(x) < 0.12 && y > 0.16 && y < 0.6) return [2, '#8a5228']; const h = 0.27 + Math.sin(x * 2.2 + 0.6) * 0.06; if (y < h - 0.14) return [3, '#1f62b4']; if (y < h) return [4, '#86b83c']; return [5, '#ffe6a0']; },
  (x, y, a) => { const s = Math.hypot(x + 0.28, (y - 0.68) * a), an = Math.atan2((y - 0.68) * a, x + 0.28); if (s < 0.36) return [1, '#ffcf3c']; if (s < 0.58) return [2, Math.sin(an * 9) > 0 ? '#ff9a2c' : '#ffe48c']; const m = Math.hypot(x - 0.34, (y - 0.28) * a), n = Math.hypot(x - 0.18, (y - 0.31) * a); if (m < 0.34 && n > 0.3) return [3, '#f2f5ff']; for (const [i, j] of [[-0.5, 0.2], [0.62, 0.62], [-0.12, 0.1], [0.6, 0.88]]) if (Math.abs(x - i) + Math.abs((y - j) * a) < 0.13) return [5, '#fff0b0']; return [6, y > 0.5 ? '#2a2a86' : '#1b1f66']; },
  (x, y, a) => { const b = (px, py, s) => { const X = (x - px) / s, Y = ((y - py) * a) / s; return Math.abs(Y - Math.abs(X) * 0.62 + 0.1) < 0.2 * (1.15 - Math.abs(X)) && Math.abs(X) < 1; }; if (b(-0.24, 0.79, 0.56) || b(0.42, 0.62, 0.42)) return [1, '#ffffff']; const w = 0.48 + Math.sin(x * 5) * 0.03; if (y > w) return [2, y > 0.74 ? '#58b0e8' : '#a8dcf4']; const f = (px, py, s, d) => { const X = (x - px) / s * d, Y = (y - py) * a / s; return (X * X + Y * Y * 3.4 < 1) || (X < -0.8 && X > -1.5 && Math.abs(Y) < (-X - 0.7) * 0.8); }; if (f(0.14, 0.31, 0.42, 1)) return [3, '#ff8a34']; if (f(-0.3, 0.13, 0.32, -1)) return [4, '#ffd04c']; return [5, y > 0.36 ? '#2f8cc4' : y > 0.2 ? '#1b62a4' : '#123f82']; },
  (x, y, a) => { const man = (px, c, k) => { const X = (x - px), Y = (y - 0.2) * a; if (Math.hypot(X, Y - 0.98) < 0.16) return [k, '#f2c090']; if (Y > 0 && Y < 0.84 && Math.abs(X) < 0.13 + (0.84 - Y) * 0.15) return [k + 1, c]; return null; }; const p = man(-0.3, '#d8452c', 1) || man(0.3, '#3c6cc8', 3); if (p) return p; const s = Math.hypot((x - 0) * 1.0, (y - 0.36) * a - 0.1); if (y < 0.23 + Math.sin(x * 2) * 0.03) return [7, '#6f9c34']; if (s < 0.98) return [8, '#ffe08a']; return [9, y > 0.6 ? '#e8923c' : '#f2b45c']; },
  (x, y, a) => { const q = Math.hypot(x, (y - 0.26) * a); if (y < 0.26) return [1, y < 0.12 ? '#3a4c94' : '#6d7cc0']; if (q < 0.3) return [2, '#fff8dc']; const k = Math.floor((q - 0.3) / 0.2); return [3 + k, ['#ffe08a', '#ffb86c', '#f08c86', '#c47cb0', '#8a78c4', '#5a68b4', '#44559c'][Math.min(k, 6)]]; },
];
function glassArt(tall) { // 圖案＋鉛線；alpha 記錄屬於哪一塊（0 = 石頭或鉛線）
  const W = tall ? 132 : 268, H = tall ? 216 : 118, c = newCanvas(W, H), g = c.getContext('2d', { willReadFrequently: true }), im = g.createImageData(W, H), id = new Uint8ClampedArray(W * H), r = rng(77), box = [];
  if (tall) { const cw = 40, ch = 50, x0 = 3, gp = 3, yb = 38; box.push([3, H - 4 - 0, W - 6, 0]); box.length = 0; for (let i = 0; i < 6; i++) box.push({ x: x0 + (i % 3) * (cw + gp), y: yb + 3 + (1 - (i / 3 | 0)) * (ch + gp) - 3, w: cw, h: ch, k: i + 1 }); box.push({ x: x0, y: 3, w: W - 6, h: 32, k: 7 }); box.push({ x: x0, y: yb + 2 * (ch + gp), w: W - 6, h: H - 3 - (yb + 2 * (ch + gp)), k: 8, arch: 1 }); }
  else { const cw = 35, gp = 3; for (let i = 0; i < 7; i++) box.push({ x: 3 + i * (cw + gp), y: 3, w: cw, h: 70, k: i + 1, arch: 1 }); box.push({ x: 60, y: 77, w: 148, h: 38, k: 8, arch: 0.6 }); }
  const lit = new Map(); // 書名：每格放大成 2×2 或 3×3 的金色玻璃
  const b8 = box[box.length - 1], q = cells({ gap: 1.4 }), sc = 3, ty = b8.y + (tall ? 11 : 3), tx = b8.x + b8.w / 2; for (const p of q) for (let j = 0; j < sc; j++) for (let i = 0; i < sc; i++) lit.set(Math.round(tx + p.x * sc - sc / 2 + i) + ',' + Math.round(ty + (p.y + 5) * sc + j), 1);
  for (const b of box) { const reg = new Int32Array(b.w * b.h).fill(-1), col = [], cs = 7, sd = {}, seed = (i, j) => sd[i + ',' + j] ||= [(i + 0.15 + r() * 0.7) * cs, (j + 0.15 + r() * 0.7) * cs, r(), r()], asp = b.h / (b.w / 2);
    for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const X = (x + 0.5) / b.w * 2 - 1; if (b.arch) { const ah = Math.min(b.w / 2 * (b.arch === 1 ? (tall ? 0.62 : 1.1) : 0.42), b.h * 0.72), t = y - (b.h - ah); if (t > 0 && t / ah > Math.pow(1 - Math.abs(X) ** (tall ? 1.7 : 1.45), 0.62)) continue; }
      let k, h; const Y = (y + 0.5) / b.h; if (b.k === 8) { const L = lit.has((b.x + x) + ',' + (b.y + y)); if (L) { k = 1; h = '#ffd860'; } else { const e = Math.hypot(X * b.w / 2, y - b.h * 0.45) / (b.w / 2); k = 2 + Math.floor(e * 5); h = ['#1c2c8c', '#23239a', '#3a1f84', '#5a1c6c', '#7a1c4c', '#8c2438'][Math.min(5, Math.floor(e * 5))]; } } else [k, h] = DAYS[b.k - 1](b.k === 7 && tall ? X * 2.6 : X, Y, b.k === 7 && tall ? 1.25 * asp * 1.15 : asp);
      const ci = Math.floor(x / cs), cj = Math.floor(y / cs); let bd = 1e9, bi = null, bn = 0; if (!(b.k === 8 && k === 1)) for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) { const p = seed(i, j), d = (x - p[0]) ** 2 + (y - p[1]) ** 2; if (d < bd) { bd = d; bi = p; bn = (i + 9) * 97 + j + 9; } } reg[y * b.w + x] = k * 100000 + bn; const v = 0.8 + (bi ? bi[2] : 0.6) * 0.36 + (r() - 0.5) * 0.08; col[y * b.w + x] = hexv(h).map((q, m) => q * v + (bi && bi[3] > 0.82 ? 16 : 0)); }
    for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const i = y * b.w + x, a = reg[i]; if (a < 0) continue; const nb = (dx, dy) => x + dx < b.w && y + dy < b.h && reg[i + dx + dy * b.w] >= 0 && reg[i + dx + dy * b.w] !== a, me8 = a / 100000 | 0, gold = b.k === 8 && me8 === 1; const lead = !gold && (nb(1, 0) || nb(0, 1)), o = ((H - 1 - (b.y + y)) * W + b.x + x) * 4, p = lead ? [14, 12, 22] : col[i]; im.data[o] = p[0]; im.data[o + 1] = p[1]; im.data[o + 2] = p[2]; im.data[o + 3] = 255; id[(H - 1 - (b.y + y)) * W + b.x + x] = lead ? 0 : gold ? 9 : b.k; } }
  g.putImageData(im, 0, 0); const c2 = newCanvas(W, H), g2 = c2.getContext('2d'), im2 = g2.createImageData(W, H); for (let i = 0; i < W * H; i++) { im2.data[i * 4] = id[i] * 25; im2.data[i * 4 + 1] = im.data[i * 4 + 3]; im2.data[i * 4 + 3] = 255; } g2.putImageData(im2, 0, 0); return { c, m: c2, W, H };
}
const glassC = {};
export function openingScene() {
  start(); const tall = view.portrait, A = glassC[tall] ||= glassArt(tall), U = 16, w = A.W / U, h = A.H / U, z = -5, y0 = tall ? 1.5 : 1.15;
  begin({ ...VOID, chaos: 0, top: '#05050c', mid: '#05050c', bot: '#05050c', fog: '#07070f', deep: '#050510', shallow: '#101224', hemi: '#8088b8', ground: '#181624', key: '#c8ccff', hemiI: 0.5, keyI: 0.16, bloom: 0.55, vig: 0.5, dof: 0.1, refl: 0.95, spark: 0, rays: 0.0, fogN: 30, fogF: 120, glow: '#ffe6b0' }, { pitch: 5 }); setMood('hold');
  const wa = makeWater(); wa.u.wob.value = 0.22; spawn(0, 1.4, { bounds: B0 }); face('up'); input.lock = true; cam({ half: tall ? 5 : 9.3, dist: 6, pitch: 5, up: tall ? 4.9 : 2.7 });
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, room = $('coverline').getBoundingClientRect().top - top - (tall ? 92 : 46), want = Math.max(8, Math.min(view.w * (tall ? 0.8 : 0.74) / w, room / h)); for (let i = 0; i < 9; i++) rig.half *= spot(y0 + h / 2, z).u / want; lens.y = (top + h * want / 2 - spot(y0 + h / 2, z).py) / view.h; // 窗子放到最大，但留出旅人和經文的位置
  const nt = (cv, srgb) => { const t = new T.CanvasTexture(cv); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; }, D = Array.from({ length: 10 }, () => 0), u = { t: { value: nt(A.c, 1) }, m: { value: nt(A.m) }, d: { value: D }, sz: { value: new T.Vector2(A.W, A.H) }, uTime };
  const wall = new T.Mesh(new T.PlaneGeometry(64, 40), new T.MeshLambertMaterial({ map: stoneTex() })); wall.position.set(0, 20 - 0.2, z - 0.12); stage.add(wall);
  const gm = new T.ShaderMaterial({ uniforms: u, transparent: true, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D t,m;uniform float d[10],uTime;uniform vec2 sz;${NOISE}
    void main(){vec2 p=floor(vUv*sz),q=(p+.5)/sz;vec4 k=texture2D(m,q);if(k.g<.5){float e=0.;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 o=floor(vec2(cos(a),sin(a))*2.9+.5);e=max(e,texture2D(m,q+o/sz).g);}if(e<.5)discard;vec3 s=mix(vec3(.12,.115,.15),vec3(.25,.235,.27),h21(p))*(texture2D(m,q-vec2(0.,1.5)/sz).g>.5?1.5:.8);gl_FragColor=vec4(s*.42,1.);return;}
    vec3 c=texture2D(t,q).rgb;int i=int(k.r*255./25.+.5);float l=0.;for(int j=0;j<10;j++)if(j==i)l=d[j];float n=.82+.36*vn(p*.07+vec2(uTime*.12,uTime*.05));if(i==0){gl_FragColor=vec4(c*.5,1.);return;}
    vec3 g=c*c*.5+c*.75;gl_FragColor=vec4(g*mix(.05,1.18*n,l)+c*max(0.,l-1.)*1.5,1.);}` });
  const win = new T.Mesh(new T.PlaneGeometry(w, h), gm); win.position.set(0, y0 + h / 2, z); win.renderOrder = 1; stage.add(win);
  const cols = ['#ffd070', '#6cc0f0', '#6cd070', '#8890ff', '#50b0e8', '#ffa050', '#f0a0b0'], bm = cols.map((c, i) => { const b = beam(tall ? ((i % 3) - 1) * 2.7 : (i - 3) * 2.4, z + 0.5 + (i % 3) * 0.3, { h: tall ? 11 : 7, w: tall ? 3.4 : 2.6, k: 0.17, color: c, y: 0 }); b.ring.visible = false; b.mesh.rotation.x = 0.16; return b; }); // 從每扇窗落下的光
  onUpdate(dt => { bm.forEach((b, i) => b.u.k.value = 0.17 * Math.min(1, D[i + 1])); const a = D.reduce((x, y) => x + Math.min(1, y), 0) / 9; lampA.position.set(0, 3, -1.4); lampA.color.set('#ffe0b0'); lampA.distance = 15; lampA.intensity = 13 * a; lampB.position.set(tall ? -2.6 : -5, 2.4, 0.4); lampB.color.set('#6c8cff'); lampB.distance = 12; lampB.intensity = 9 * a; if (R() < dt * 9 * a) P().emit({ x: (R() - 0.5) * (tall ? 8 : 17), y: 0.6 + R() * 8, z: -3.6 + R() * 4, vy: -0.06, vx: 0.05, life: 4.5, size: 0.035, color: cols[R() * 7 | 0], bright: 1.2, sw: 0.2 }); });
  const on = (i, d = 0.9) => tween(d, t => D[i] = t < 0.45 ? t / 0.45 * 1.5 : lerp(1.5, 1, (t - 0.45) / 0.55), t => t);
  dawn(1); bg((async () => { await wait(0.7); for (let i = 1; i <= 7; i++) { bg(on(i)); play(i === 7 ? 'chime' : 'pop'); ripple((R() - 0.5) * 5, -1 + R() * 2, 0.4); await wait(0.42); } await wait(0.2); play('light'); bg(on(8, 1.6)); await on(9, 1.6); })());
  return { enter: () => { play('chime'); for (let i = 1; i < 10; i++) if (D[i] < 1) bg(on(i, 0.8)); return dock(tall ? { y: y0 + 11.25, z, w: 8.2, h: 4.7 } : { y: y0 + 3.7, z, w: w + 0.4, h: h + 0.4 }); } };
}
let stoneC;
const stoneTex = () => { if (!stoneC) { stoneC = newCanvas(512, 320); const g = stoneC.getContext('2d'), r = rng(52), k = ['#15141c', '#23212c', '#302d3a', '#3b3746']; for (let j = 0; j < 20; j++) { const off = (j % 2) * 16 + (r() * 6 | 0), t = []; for (let y = 0; y < 16; y++) for (let x = 0; x < 512; x++) { const b = (x + off) / 32 | 0, f = (x + off) % 32; t[b] ??= r(); let v = 1.1 + t[b] * 1.1 + (r() - 0.5) * 0.7; if (y === 15 || f === 0) v = 0; else if (y === 0 || f === 1) v += 0.7; g.fillStyle = k[clamp(Math.round(v), 0, 3)]; g.fillRect(x, j * 16 + y, 1, 1); } } } return texOf(stoneC, { mip: true }); };
