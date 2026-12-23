// 第十四章以後共用的舞台零件：平地、橡樹林、屋裡、鏡頭、人群。場景檔只要從這裡拿
import { G, T, env, tweenEnv, tween, wait, until, bg, onUpdate, rig, clamp, lerp, smooth, snapCamera, lampA, lampB, camera } from './engine.js';
import { makeTerrain, makeFlora, makeWater, Actor, groundAt, beam, glyph, refs } from './world.js';
import { S, say, goal, pointer, age, tally } from './story.js';
import { spawn, me, input, face } from './hero.js';
import { play, setMood } from './audio.js';
import { R, P, near, fade, toMarker, sunTo, title, vnoise, skyline, plant, petals, Person } from './stagecraft.js';
import { sunOn } from './ch02.js';
import { talk, above } from './ch03.js';
import { gather, fly, carry, fire, wind, presence, work } from './ch04.js';
import { warm } from './ch05.js';
import { Beast, bird } from './ch07.js';
import { at, atlas, canaan, at2, Glows } from './atlas.js';
import { P2, fit, mouth, chatter, eyeAt, later, mk, DAY, EVEN, DARK } from './ch11.js';
import { art } from './art.js';
import { memphis, NILE, camTo, begin, MORN, lampV, trail, camel, focus, band, spots, altarAt } from './ch12.js';
import { flocks, behind, men, pitch, veil, glint, dustUp, brink, valley, ridge, GOLD, YB, rv } from './ch13.js';
export { memphis, NILE, G, T, env, tweenEnv, tween, wait, until, bg, onUpdate, rig, clamp, lerp, smooth, snapCamera, lampA, lampB, camera, makeTerrain, makeFlora, makeWater, Actor, groundAt, beam, glyph, refs, S, say, goal, pointer, age, tally, spawn, me, input, face, play, setMood, R, P, near, fade, toMarker, sunTo, title, vnoise, skyline, plant, petals, Person, sunOn, talk, above, gather, fly, carry, fire, wind, presence, work, warm, Beast, bird, at, atlas, canaan, at2, Glows, P2, fit, mouth, chatter, eyeAt, later, mk, DAY, EVEN, DARK, camTo, begin, MORN, lampV, trail, camel, focus, band, spots, altarAt, flocks, behind, men, pitch, veil, glint, dustUp, brink, valley, ridge, GOLD, YB, rv };

export const NIGHT2 = { ...DARK, top: '#0c1236', mid: '#223064', bot: '#6c5c84', fog: '#38427a', stars: 0.9, fogN: 26, fogF: 130 };
export const DUSK2 = { ...EVEN, top: '#28346c', mid: '#a8788c', bot: '#ffb884', fog: '#a88c88', stars: 0.4 };
// 平地：大部分的場景都從這裡開始
export function field(e, o = {}) {
  const { x0 = -28, w = 92, z0 = -30, d = 66, hill = 3, base = 0.46, gv = 0.6, path = 0, n = 1100, fl = 0.3, cr = 0.06, s = 0.78, sky = 6, minH = 0.45 } = o, h = o.h || ((x, z) => 0.75 + (vnoise(x * 0.2 + 3, z * 0.24) > 0.74 && z > 3.8 ? 0.25 : 0) + smooth(-8, -18, z) * vnoise(x * 0.13 + 4, z * 0.16) * hill);
  begin(e, { pitch: 10, up: 2.4, half: 5.4, ...o.cam }); if (o.sun) sunOn(o.sun[0], P2() ? o.sun[1] : o.sun[2] ?? o.sun[1] * 0.75); const tr = makeTerrain({ x0, w, z0, d, h, green: 0, ...o.t });
  for (let x = x0; x < x0 + w; x += 1.6) for (let z = z0 + 1; z < z0 + d; z += 1.6) tr.paint(x, z, 2.4, base + vnoise(x * 0.24 + 5, z * 0.24) * gv + (o.g ? o.g(x, z) : 0)); if (path) for (let x = x0; x < x0 + w; x += 1.1) tr.paint(x, 0.9 + Math.sin(x * 0.3) * 0.3, 1.5, -path); if (o.water) makeWater({ heightTex: tr.htex, hBox: tr.hBox }); if (n) makeFlora(n, { x0: x0 + 13, x1: x0 + w - 20, z0: -9, z1: 7, minH, flowers: fl, crop: cr, s }); if (sky) skyline(sky, true, 0.86); return tr;
}
export const oaks = (l = [[-9, -5.6, 1.1, 2], [-2.6, -7, 1.24, 1], [6.4, -5.6, 1.36, 3], [15.4, -7.2, 1.2, 2], [23.4, -5.6, 1.3, 1], [31.6, -6.6, 1.2, 3], [39, -5.6, 1.2, 2]]) => l.map(([x, z, s, k]) => new Actor('veg:oak:' + k, x, z, { scale: s, sway: 0.03 }));
export function enter(x, z, b0, b1, sp = 3.8, shift = 1.4) { spawn(x, z, { bounds: [b0, b1, -0.3, 4.6], dir: 'side' }); me.speed = sp; rig.shiftX = shift; snapCamera(); }
// 鎖住旅人，鏡頭移到 x；s = [直式寬, 橫式寬, 要放得下的高]
export function look(x, s, { d = 2.4, dist = 21, up = [3, 2.8], y, turn = 'up', flip = false, pitch } = {}) {
  input.lock = true; if (turn) face(turn, flip); let e = rig.target; if (e === me.p || !e?.pan) { e = eyeAt(me.p.x + rig.shiftX, y ?? Math.max(0.75, me.p.y)); rig.shiftX = 0; } e.fit = [fit(P2() ? s[0] : s[1], s[2]), dist]; if (!e.pan0) { e.pan0 = e.pan; e.pan = (nx, q) => { if (input.lock && rig.target === e) stepIn(nx, ...e.fit, q, 8); return e.pan0(nx, q); }; } bg(e.pan0(x, d)); bg(camTo({ half: fit(P2() ? s[0] : s[1], s[2]), dist, up: P2() ? up[0] : up[1], ...(pitch ? { pitch } : {}) }, d)); stepIn(x, fit(P2() ? s[0] : s[1], s[2]), dist, d); return e;
}
// 直的螢幕比較窄：鏡頭停下來時旅人如果會落在畫面外，讓他自己走進來一點
export function stepIn(x, half, dist = 21, d = 2, far = 4.6) {
  const w = half * (dist - me.p.z) / dist - 0.8, hx = clamp(clamp(me.p.x, x - w, x + w), me.bounds[0], me.bounds[1]), gap = Math.abs(hx - me.p.x); if (me.auto?.step) me.auto = null; if (gap < 0.12 || gap > far || me.sail || me.hold) return;
  if (d <= 0.2) { me.p.x = hx; return; } const a = me.auto = { x: hx, z: me.p.z, step: 1 }; later(3.4, () => { if (me.auto === a) me.auto = null; }); bg(until(() => me.auto !== a && !me.moving).then(() => { if (input.lock && me.want) face(...me.want); }));
}
export function release(shift = 1.4, s = [5.6, 8.6, 6.8], { d = 2, dist = 20, up = 2.6, sp, pitch } = {}) { const e = rig.target; if (e !== me.p) { rig.target = me.p; rig.shiftX = e.x - me.p.x; } if (me.auto?.step) me.auto = null; if (sp) me.speed = sp; bg(camTo({ shiftX: shift, half: fit(P2() ? s[0] : s[1], s[2]), dist, up, ...(pitch ? { pitch } : {}) }, d)); input.lock = false; }
export const tail = (F, d = 1.2, g = 0.86) => F.forEach((p, i) => p.follow(d + i * g)); // 一家人跟在後面
export const line = (F, x, step = -1.3, z = -1, dir = 'side', flip = false) => F.forEach((p, i) => { p.stay(); p.rest = [dir, flip]; bg(p.go(x + i * step, z - (i % 2) * 0.4)); }); // 排好站定
export const glow = (x, y, z, f = () => 1, { c = '#ffa850', dist = 13, k = 18, l = lampB } = {}) => onUpdate(() => { l.position.set(x, y, z); l.color.set(c); l.distance = dist; l.intensity = k * f() * (0.92 + 0.08 * Math.sin(G.time * 10)); }); // 火光
export const rain = (rate, f) => onUpdate(dt => { for (let n = rate * dt; n > 0; n--) if (R() < n) P().emit(f()); });
export const stars = (gl, n, x, w, { y = 9, h = 12, z = -14, d = 14, t = 3, c = ['#fff4d8', '#d8e4ff'] } = {}) => { for (let i = 0; i < n; i++) gl.add(x + (R() - 0.5) * w, y + R() * h, z - R() * d, c[i % 6 ? 0 : 1], G.time + R() * t, i % 31 ? 0.07 + R() * 0.08 : 0.32); };
export const people = (l, o) => mk(l, { sp: 3.6, ...o });
// 鏡頭先抬到天上，人都離開畫面以後才亮經文；回傳的函式再把鏡頭帶回來
export async function skyward([p, l], d = 2) { const e = rig.target, y = e.y, dy = P2() ? p : l; input.lock = true; await tween(d, t => e.y = lerp(y, y + dy, t)); me.a.mesh.visible = false; return async (q = 2) => { me.a.mesh.visible = true; await tween(q, t => e.y = lerp(y + dy, y, t)); await wait(0.15); }; }
export const vanish = (p, d = 0.8) => tween(d, t => p.a.u.uBirth.value = Math.max(0.001, 1 - t)).then(() => { p.a.mesh.visible = false; });
// 屋裡：一面泥磚牆，牆上有窗有門
export function room(e, { door = 6, open = false, x1 = 26, warmK = 40, lampsAt = [0, 12, 19], day = false } = {}) {
  begin({ ...DARK, top: '#0a0a18', mid: '#141226', bot: '#1c1626', fog: '#1a1420', hemi: '#d8b898', ground: '#4a3024', key: '#ffd8a8', hemiI: 0.95, keyI: 0.9, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.66, dof: 0.2, ...e }, { pitch: 9, up: 2.3, half: 5.2 }, true); const tr = makeTerrain({ x0: -14, w: x1 + 18, z0: -6, d: 34, h: () => 0.75, green: 0, sandTo: 2 });
  for (let i = 0; i < Math.ceil((x1 + 18) / 12); i++) new Actor(i % 2 ? day ? 'room:day' : 'room:win' : 'room:jar', -8 + i * 11.94, -4, { y: 0.7, sink: 0, shadow: false, scale: 1 }); for (let i = 0; i < Math.ceil((x1 + 18) / 12); i++) for (let j = 1; j < 4; j++) new Actor(`roomup:${j}${day ? ':day' : ''}`, -8 + i * 11.94, -4.02, { y: 0.7 + j * 5.94, sink: 0, shadow: false, scale: 1 }); const D = { x: door, shut: new Actor('gate:shut', door, -3.7, { sink: 0 }), open: new Actor(day ? 'gate:day' : 'gate:open', door, -3.78, { sink: 0 }) }; D.shut.mesh.visible = !open; D.set = o => { D.shut.mesh.visible = !o; play(o ? 'creak' : 'thud'); }; const lit = { k: 1 }; lampsAt.forEach(x => lampV(x, -3)); glow((door + 6), 4.4, 1, () => lit.k, { c: '#ffb060', dist: 26, k: warmK }); return { tr, D, lit };
}
// 所多瑪：城牆、城門和一排房子（和第十三章是同一座城）
export function sodom(CX, z = -4.8) {
  const W = [[CX - 6.7, 'x'], [CX, 'gate'], [CX + 6.7, 'x'], [CX + 13.4, 'x']].map(([x, k]) => new Actor('citywall:' + k, x, z, { scale: 1.14 })), HS = [['house:4', -8, 1.2, 1], ['house:1', -3.6, 2, 1.06], ['tower:2', 0.6, 1.6, 1.1], ['house:6', 4.4, 2, 1], ['house:3', 9, 1.4, 1.06], ['tower:3', 13, 1.2, 1], ['house:5', -11.6, 0.6, 0.9]].map(([n, dx, y, s]) => new Actor(n, CX + dx, z - 2.6 - (y > 1.5 ? 1.6 : 0), { y, scale: s })), tw = new Actor('tower:1', CX - 10.6, z + 0.2, { scale: 1.06 }), gw = new Glows(60);
  const o = { W, HS, tw, gw, lit(t = 1.6) { HS.forEach((q, i) => { later(i / HS.length * t, () => { if (q.cv.n < 2) return; q.u.uFrame.value = 1; [[-0.1, 2.9], [1.3, 2.9]].forEach(([dx, dy]) => gw.add(q.p.x + dx, q.p.y + dy, q.p.z + 0.3, '#ff9c3c', G.time, 0.7)); }); }); }, dark(t = 1.6) { HS.forEach((q, i) => later(i / HS.length * t, () => { if (q.cv.n > 1) q.u.uFrame.value = 0; })); return tween(t, k => gw.u.k.value = 1 - k); } }; return o;
}
// 帳棚裡面：織布的牆、柱子、地毯和燈
export function tentroom(e, { x1 = 24, warmK = 36, lampsAt = [0, 13], glowAt = 7, poles = [-3.4, 5.4, 14.4, 23] } = {}) {
  begin({ ...DARK, top: '#0a0a18', mid: '#141226', bot: '#1c1626', fog: '#1c1210', hemi: '#e0b890', ground: '#4a2c20', key: '#ffd8a8', hemiI: 0.95, keyI: 0.9, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.66, dof: 0.2, ...e }, { pitch: 9, up: 2.3, half: 5.2 }, true); const tr = makeTerrain({ x0: -14, w: x1 + 18, z0: -6, d: 34, h: () => 0.75, green: 0, sandTo: 2 });
  for (let i = 0; i < Math.ceil((x1 + 18) / 12); i++) for (let j = 0; j < 4; j++) new Actor('tentin:' + Math.min(3, j + 1), -8 + i * 11.94, -4 - j * 0.01, { y: 0.7 + j * 5.94, sink: 0, shadow: false }); poles.forEach(x => new Actor('pole', x, -3.4, { sink: 0 })); [2, 11].forEach(x => new Actor('rug', x, -1.6, { sink: 0.62, shadow: false }));
  const lit = { k: 1 }; lampsAt.forEach(x => lampV(x, -3)); glow(glowAt, 4.2, 1, () => lit.k, { c: '#ffb468', dist: 24, k: warmK }); return { tr, lit };
}
// 亮在天上的名字
export const word = (t, x, y, z, o = {}) => { const s = o.size || 0.24, c = [...t], w = s * 13.4, gs = c.map((q, i) => glyph(q, x + (i - (c.length - 1) / 2) * w, y, z, { size: s, seed: i + 2, ...o })); return { gs, form: (d = 1.5) => gs.forEach((g, i) => later(i * 0.28, () => { play('star'); bg(g.form(d)); })), fade: (d = 1) => gs.forEach(g => bg(g.fade(d))) }; };
// 牽著走的牲口：跟在旅人後面
export const herd = (l, { gap = 1.5, z = 1.7, dir = -1 } = {}) => { const o = { on: true, l }; onUpdate(() => { if (o.on) o.l.forEach((b, i) => { const tx = me.p.x + dir * (1.6 + i * gap); if (Math.abs(tx - b.p.x) > 0.8) { b.to = [tx, z + (i % 2) * 0.9]; b.rest = tx < b.p.x; } }); }); return o; };
export const pail = (p, k = 0.46, n = 'jar') => carry(n, p, 0.42, 0.55, { scale: k, sink: 0 });
export { baby } from './ch04.js';
// 已經築好的壇
export const altarOn = (x, z) => { const A = altarAt(x, z); A.a.mesh.visible = true; A.a.u.uBirth.value = 1; return A; };
// 雅各的十個大兒子（約瑟和便雅憫另外出場）
export const BRO = [['reubenm', 'ochre'], ['simeon', 'clay'], ['levi', 'sky'], ['judah', 'plum'], ['dan', 'moss'], ['naph', 'rose'], ['gad', 'ash'], ['asher', 'sun'], ['issa', 'teal'], ['zebu', 'wool']];
export const caravan = (n, x, z = -2.4, o = {}) => Array.from({ length: n }, (_, i) => { const c = new Beast('camel', x - i * 2.1, z - (i % 2) * 1.1, { sp: 3, s: 0.94, ...o }); carry('saddle', c, -0.1, 1.72, { scale: 0.62, sink: 0 }); return c; });
export const rider = (c, k) => carry(`human:${k}`, c, -0.06, 1.86, { scale: 0.86, sink: 0 });
// 地圖上走一段路：RT = [[經度, 緯度], …]；o.to(幾分之幾, 秒)
export function mapwalk(e, RT, { n = 4, kind = 'beast:camel', half, s = 0.34, dist = 21, pitch = 42, gap = 0.035 } = {}) {
  const a = atlas({ ...e }), g = a.g, Q = RT.map(q => at(...q)), c = eyeAt(Q[0][0], 0.6, Q[0][1]), N = Q.length - 1; spawn(Q[0][0] + 0.5, Q[0][1] + 0.9, { bounds: [-39, 33, -23, 35] }); me.a.mesh.visible = false; input.lock = true; rig.target = c; Object.assign(rig, { half: half || (P2() ? 5 : 7.6), dist, pitch, up: 0.5 }); snapCamera();
  const M = Array.from({ length: n }, () => new Actor(kind, Q[0][0], Q[0][1], { scale: s, anim: true, fps: 8 })), pos = k => { const u = clamp(k, 0, 1) * N, i = Math.min(N - 1, Math.floor(u)), t = u - i; return [lerp(Q[i][0], Q[i + 1][0], t), lerp(Q[i][1], Q[i + 1][1], t)]; }, o = { g, Q, c, k: 0, M, on: true };
  onUpdate(dt => { M.forEach((m, i) => { const p = pos(o.k - i * gap), q = pos(o.k - i * gap + 0.02); m.frame(dt); m.flip = q[0] < p[0]; m.p.set(p[0], Math.max(0.5, groundAt(p[0], p[1])), p[1]); }); if (o.on) { const p = pos(o.k), f = 1 - Math.exp(-2 * dt); c.x = lerp(c.x, p[0], f); c.z = lerp(c.z, p[1], f); } }); o.to = (k, d) => { const k0 = o.k; return tween(d, t => o.k = lerp(k0, k, t), t => t); }; o.name = (t, i, dy = 1.9) => talk(t, v => v.set(Q[i][0], dy, Q[i][1])); return o;
}
// 監牢裡：石牆、鐵窗照進來的一道光
export function jail(e, { x1 = 26, door = 20, warmK = 20 } = {}) {
  begin({ ...DARK, top: '#06060e', mid: '#0c0c18', bot: '#14141e', fog: '#101018', hemi: '#a8b0d0', ground: '#2c2c38', key: '#b8c8f0', hemiI: 0.9, keyI: 0.8, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.74, dof: 0.2, ...e }, { pitch: 9, up: 2.3, half: 5.2 }, true); const tr = makeTerrain({ x0: -14, w: x1 + 18, z0: -6, d: 34, h: () => 0.75, green: 0, sandTo: 2 }), n = Math.ceil((x1 + 18) / 12);
  for (let i = 0; i < n; i++) { new Actor(i % 2 ? 'jail:win' : 'jail:x', -8 + i * 11.94, -4, { y: 0.7, sink: 0, shadow: false }); for (let j = 1; j < 4; j++) new Actor('jail:x:up', -8 + i * 11.94, -4.02, { y: 0.7 + j * 5.94, sink: 0, shadow: false }); } const D = new Actor('jaildoor', door, -3.7, { sink: 0 }), lit = { k: 1 }; glow(4, 5, 0.6, () => lit.k, { c: '#a8c4f4', dist: 24, k: warmK, l: lampA }); return { tr, D, lit };
}
// 埃及人的大房子：彩繪的牆和蓮花柱
export function hall(e, { x1 = 30, cols = [-5.6, 3.4, 12.4, 21.4, 30], warmK = 30, at: gx = 9 } = {}) {
  begin({ ...DAY, top: '#6a4c34', mid: '#9c7a4e', bot: '#c8a46c', fog: '#b08c58', hemi: '#ffeccc', ground: '#8a6844', key: '#ffe8b8', hemiI: 1.15, keyI: 1.3, stars: 0, refl: 0, spark: 0.1, fogN: 34, fogF: 130, vig: 0.5, dof: 0.2, ...e }, { pitch: 9, up: 2.4, half: 5.2 }, true); warm('hallwall', 'lotus'); const tr = makeTerrain({ x0: -16, w: x1 + 22, z0: -8, d: 34, h: () => 0.75, green: 0, sandTo: 2.4 });
  for (let i = 0; i < Math.ceil((x1 + 20) / 12); i++) { new Actor('hallwall', -10 + i * 11.94, -5, { y: 0.7, sink: 0, shadow: false }); for (let j = 0; j < 3; j++) new Actor('hallup:' + (j + 1), -10 + i * 11.94, -5.02, { y: 9.9 + j * 5.94, sink: 0, shadow: false }); } cols.forEach(x => new Actor('lotus', x, -3.7, { sink: 0, scale: 1.02 })); const lit = { k: 1 }; glow(gx, 4.6, 1, () => lit.k, { c: '#ffc070', dist: 26, k: warmK }); return { tr, lit };
}

// 像素圖做成的光影（夢裡的樣子、話裡提到的人、祝福裡的比方）：form 出現、to 調亮度、fade 消失
export function figure(artName, x, y, z, { k: scale = 1, color = '#ffe2a0', flip = false } = {}) {
  const shape = new Actor(artName, x, z, { y, scale, shadow: false, sink: 0, birth: 0.001, edge: color, flip }); let level = 0;
  Object.assign(shape.mat, { transparent: true, alphaTest: 0.02, depthWrite: false }); shape.mat.color.copy(new T.Color(color).lerp(new T.Color('#ffffff'), 0.45)); shape.mesh.renderOrder = 11; shape.u.uFlip.value = flip ? 1 : 0; shape.u.uLit.value = 0.7;
  onUpdate(() => { shape.p.y = y + Math.sin(G.time * 1.3 + x) * 0.05; });
  const show = value => { level = value; shape.mesh.visible = value > 0.01; shape.mat.opacity = Math.min(1, 0.88 * value); }, change = (target, seconds) => { const start = level; return tween(seconds, t => show(lerp(start, target, t))); }; show(0);
  return { shape, form(seconds = 1.6) { play('star'); shape.birth(seconds * 0.8); return change(1, seconds); }, to: (target, seconds = 1) => change(target, seconds), fade: (seconds = 1) => change(0, seconds) };
}
// 車輛：kind = wagon:1 wagon:2 chariot；前面有牲口拉，後面可以坐人
export function cart(kind, x, z, { sp = 2.4, flip = false, beast = 'ox', s = 1, riders = [] } = {}) {
  const w = new Actor(kind, x, z, { scale: s }), ch = kind === 'chariot', b = new Beast(beast, x, z + 0.1, { s: ch ? 0.92 : 0.9, sp }), o = { p: w.p, w, b, to: null, sp, flip, riders: [] }, dx = ch ? 3.3 : 4.1; b.rest = flip;
  riders.forEach(([k, g, rx = 0, ry = 1.5, sc = 0.84], i) => { const a = new Actor(`human:${k}:side:${g}`, x, z, { shadow: false, scale: sc, sink: 0 }); a.rx = rx; a.ry = ry; a.kg = [k, g]; a.zo = -0.06 + i * 0.01; o.riders.push(a); });
  onUpdate(dt => { let mv = false; if (o.to !== null) { const d = o.to - w.p.x, m = o.sp * dt; if (Math.abs(d) <= m) { w.p.x = o.to; o.to = null; } else { w.p.x += Math.sign(d) * m; o.flip = d < 0; mv = true; } } const f = o.flip ? -1 : 1; w.flip = o.flip; w.frame(0); w.p.y = groundAt(w.p.x, w.p.z) + (mv ? Math.abs(Math.sin(G.time * 9)) * 0.035 : 0); b.p.x = w.p.x + f * dx * s; b.p.z = w.p.z + 0.1; b.to = null; b.a.flip = b.rest = o.flip; b.a.anim = mv; if (mv && R() < dt * 5) dustUp(w.p.x - f * 1.4, w.p.z + 0.3, 2); o.riders.forEach(a => { a.p.set(w.p.x + f * a.rx * s, w.p.y + a.ry * s, w.p.z + a.zo); a.flip = o.flip; a.frame(0); }); });
  o.go = nx => { o.to = nx; return until(() => o.to === null); }; return o;
}

// 尼羅河邊：後面是河，前面是岸
export const river = (e, o = {}) => { const tr = field(e, { x0: -34, w: 100, n: 620, fl: 0.1, cr: 0.02, water: true, h: (x, z) => { const s = z + 5.6 + Math.sin(x * 0.2) * 0.5; return s < 0 && s > -15 ? -1.6 : 0.75; }, ...o }); for (let i = 0; i < 26; i++) new Actor('reeds:' + (1 + i % 3), -16 + i * 2.3 + (i % 3) * 0.4, -4.9 - (i % 2) * 0.3, { sway: 0.08 }); return tr; };
