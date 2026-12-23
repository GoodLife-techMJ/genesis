// 創世記第二章：七幕。安息 → 塵土與氣息 → 伊甸園 → 四道河 → 吩咐 → 起名 → 骨中的骨
import { T, G, env, tweenEnv, tween, wait, until, bg, onUpdate, rig, clamp, lerp, smooth, easeOut, snapCamera, lampA, view } from './engine.js';
import { refs, makeWater, makeTerrain, makeFlora, makeCloud, Actor, beam, word, shaft, waterfall, ripple, groundAt } from './world.js';
import { S, say, goal, tag, pointer, askName, makeRoom, measure } from './story.js';
import { spawn, me, input, face } from './hero.js';
import { play, setMood } from './audio.js';
import { R, P, BLUE, DUSK, NIGHT, DAWN, near, fade, toMarker, sky, sunTo, moonTo, begin, camTo, title, vnoise, skyline, plant, flock, meadowH, wander, splash, Person, petals } from './stagecraft.js';

export const REST = { ...BLUE, top: '#4f86c6', mid: '#efc894', bot: '#ffe8b4', fog: '#f2dcb0', hemi: '#fff0d8', ground: '#7a7a58', key: '#ffdc98', deep: '#2f6a94', shallow: '#f0c896', glow: '#ffe6a8', hemiI: 1.45, keyI: 2.5, rays: 0.15, keyX: 8, keyY: 7, keyZ: 7 };
export const HAZE = { ...BLUE, top: '#8d7f80', mid: '#c4a890', bot: '#ecd4ac', fog: '#d8bc96', hemi: '#ffecd6', ground: '#8a6248', key: '#ffe0b0', deep: '#a88a6a', shallow: '#d8bc96', glow: '#ffe6b8', hemiI: 1.3, keyI: 1.9, fogN: 8, fogF: 46, sat: 0.92, rays: 0, spark: 0, refl: 0 };
export const EDEN = { ...BLUE, top: '#2f7ccc', mid: '#8ccbe8', bot: '#eef0c8', fog: '#d6ecd4', hemi: '#ecfff0', ground: '#5c8c5a', key: '#ffeeba', glow: '#fff2b8', deep: '#1f6f98', shallow: '#74ccc4', hemiI: 1.45, keyI: 2.9, rays: 0.12, sat: 1.1, fogN: 13, fogF: 64, keyX: 9, keyY: 9, keyZ: 7 };
export const sunOn = (a, e) => { refs.sky.u.sunOn.value = 1; Object.assign(sky, { sa: a, se: e }); };
export const still = (n, x, z, o = {}) => { const a = new Actor('beast:' + n, x, z, o); a.t = R() * 4; onUpdate(dt => { a.p.y = groundAt(a.p.x, a.p.z); a.u.uFrame.value = 0; a.u.uFlip.value = a.flip ? 1 : 0; }); return a; };

// ═════════ 一　第七日：安息 ═════════
async function rest() {
  begin(REST, { pitch: 10, up: 1.9, half: 5.2, dist: 19 }); sunOn(0.07, view.portrait ? 0.15 : 0.14); setMood('life');
  const tr = makeTerrain({ x0: -24, w: 60, z0: -12, d: 24, h: meadowH, green: 1 }); makeWater({ heightTex: tr.htex, hBox: tr.hBox }); skyline(6, true); makeFlora(1000, { x0: -20, x1: 22, z0: -8, z1: 7, minH: 0.45, flowers: 0.4, crop: 0.05, s: 0.74 });
  plant([[-13, -4, 'fig'], [-9.4, -6.2, 'palm'], [-4.8, -6, 'apple'], [2, -6.6, 'olive'], [7.4, -5.8, 'orange'], [12.6, -5.4, 'pomegranate'], [16.6, -4, 'fig'], [-7.6, 5.8, 'bush:1'], [5, 6, 'bush:2'], [10.6, -3.6, 'bush:4']]);
  still('ox', -6.6, -2.4); still('sheep', -4.8, -1); still('sheep', -3.6, -2.2, { flip: true }); still('lion', 3.2, -2.2, { flip: true }); still('sheep', 1.6, -1.2, { scale: 0.85 }); still('deer', 6.6, -3); still('elephant', 10.4, -2.4, { flip: true }); still('rabbit', 5, 1.8, { flip: true }); still('fox', 7.6, 1); still('donkey', -9.8, -2.6);
  flock('dove', 5, { y: 5.5, sp: 1.2 }); spawn(-1, 1.2, { bounds: [-9, 12, -3.6, 4.2] }); snapCamera(); await title(1);
  bg(camTo({ half: 7.6, dist: 27, up: 2.6 }, 6)); play('light'); await say(1, { hold: 2.2 });
  await say(2, { hold: 1.4, hooks: { 3: () => setMood('rest'), 4: () => bg(camTo({ half: 4.8, dist: 17, up: 2 }, 5)) } });
  // 這一幕的「動作」就是停下來
  goal('停下腳步，安靜一會兒'); const b = beam(me.p.x, me.p.z, { h: 7, w: 3, k: 0.5 }), q = { k: 0 };
  const off = onUpdate(dt => { q.k = clamp(q.k + (me.moving ? -dt * 0.7 : dt / 4.6)); b.mesh.position.set(me.p.x, me.p.y, me.p.z); b.ring.position.set(me.p.x, me.p.y + 0.04, me.p.z); b.u.k.value = 0.5 * q.k; if (R() < q.k * dt * 26) { const a = R() * 6.28, d = 1 + R() * 3; P().emit({ x: me.p.x + Math.cos(a) * d, y: 0.8, z: me.p.z + Math.sin(a) * d * 0.7, vy: 0.4 + R() * 0.5, life: 3, size: 0.05, color: '#ffe6a8', bright: 1.2, sw: 0.4 }); } });
  await until(() => q.k >= 1); goal(''); play('chime');
  const w = word('安息', me.p.x, 5.3, -7, { size: 0.32, color: '#b8480c', glow: 0.42, seed: 11 }); bg(w.form(3.4)); bg(camTo({ up: 2.6 }, 3));
  await say(3, { hold: 3 }); off(); bg(b.hide(1)); await fade(1, 1.8, '#fff3d6');
}

// ═════════ 二　塵土與氣息 ═════════
export const barrenH = (x, z) => 0.5 + (vnoise(x * 0.22, z * 0.26) > 0.58 ? 0.25 : 0) + smooth(-7, -16, z) * (0.6 + vnoise(x * 0.14 + 4, z * 0.16) * 3.4);
async function dust() {
  begin(HAZE, { pitch: 9, up: 1.8, half: 4.7 }); setMood('dust'); const tr = makeTerrain({ x0: -28, w: 66, z0: -34, d: 46, h: barrenH }); skyline(5, true, 0.5); plant([[-6, -4.6, 'rock:2'], [3.4, -5.4, 'rock:4'], [13.6, -4.4, 'rock:1'], [-2, 5.4, 'rock:5']]);
  const veil = Array.from({ length: 9 }, (_, i) => { const v = makeCloud(1 + i % 4, -14 + i * 4, 1.1 + (i % 3) * 0.35, -4.4 - (i % 4) * 1.8, 0.8, 0.42); v.scale.set(1.5, 0.6, 1); v.k = 0; v.renderOrder = 6; v.material.depthTest = true; return v; }), mist = { k: 0 };
  onUpdate(dt => { veil.forEach((v, i) => { v.k = mist.k; v.position.x += dt * (0.25 + i * 0.03); if (v.position.x > rig.x + 17) v.position.x = rig.x - 17; });
    if (R() < dt * 9 * (1 - mist.k)) P().emit({ x: rig.x - 8 + R() * 14, y: 0.7 + R() * 1.6, z: -5 + R() * 8, vx: 1.6 + R(), life: 2.6, size: 0.05, color: '#c79a68', bright: 0.8, solid: 0.6 });
    if (R() < dt * 46 * mist.k) P().emit({ x: rig.x + (R() - 0.5) * 17, y: 0.6, z: -6 + R() * 9, vy: 0.5 + R() * 0.7, life: 2.8, size: 0.035 + R() * 0.03, color: '#fff8ea', bright: 0.5, sw: 0.7 }); });
  spawn(-6, 1, { bounds: [-9, 9.4, -3.2, 4.2] }); snapCamera(); await title(2); await say(4, { hold: 1 });
  await toMarker(-1, 0.8, '走進空無一物的野地'); await say(5, { hold: 0.8 });
  await say(6, { hold: 2, hooks: { 0: () => { play('rise'); bg(tween(4, t => mist.k = t)); bg(tweenEnv({ mid: '#b9b0a4', bot: '#e2dccb', fog: '#cfc6b4', hemi: '#fff4e6', keyI: 1.7 }, 4)); }, 1: () => bg(tween(5, t => tr.u.wet.value = t)) } });
  await toMarker(7, 1.2, '走到濕潤的塵土旁'); const mx = 9.7, mz = -0.6, gy = groundAt(mx, mz); face('side'); bg(camTo({ half: 3.2, dist: 12, shiftX: 2.3, up: 1.3 }, 3));
  const lie = new Actor('human:adam:lie', mx, mz, { clay: 1, birth: 0.001, edge: '#c98a58' }); lie.mesh.visible = false; const lamp = { k: 0 };
  onUpdate(() => { lie.p.y = gy; lie.frame(0); lampA.position.set(mx - 0.6, gy + 1.5, mz + 1.2); lampA.color.set('#ffe2a0'); lampA.distance = 7; lampA.intensity = 5 * lamp.k; }); let adam;
  await say(7, { hold: 2.8, hooks: {
    1: () => { play('rumble'); lie.mesh.visible = true; bg(lie.birth(3.4)); P().burst(260, (i, r) => { const a = r() * 6.28, d = 2 + r() * 4; return { x: mx + Math.cos(a) * d, y: gy + 0.1 + r() * 0.8, z: mz + Math.sin(a) * d * 0.5, to: { x: mx - 0.9 + r() * 1.8, y: gy + 0.15 + r() * 0.8, z: mz + 0.05 }, life: 2.2 + r() * 1.6, size: 0.05 + r() * 0.05, color: ['#8a5a38', '#b07a4c', '#6a4430', '#d0a070'][i % 4], bright: 0.95, solid: 0.9 }; }); },
    2: () => { play('breath'); bg(tween(2, t => lamp.k = t)); const e = { x: mx - 0.72, y: gy + 0.62, z: mz + 0.1 }; let t = 0; const o = onUpdate(dt => { t += dt; for (let i = 0; i < 3; i++) { const q = R(); P().emit({ x: e.x + 2.4 * (1 - q) * Math.cos(q * 6 + t * 2), y: e.y + (1 - q) * 4.2, z: e.z + (1 - q) * 1.1 * Math.sin(q * 6 + t * 2), to: e, life: 1.4, size: 0.03 + R() * 0.02, color: '#cfe8ff', bright: 0.7 }); } if (t > 2.6) o(); }); },
    3: () => { play('heart'); bg(wait(0.5).then(() => tween(2.6, t => lie.u.uClay.value = 1 - t))); P().burst(60, (i, r) => ({ x: mx - 0.7 + r() * 1.4, y: gy + 0.6, z: mz + 0.1, vy: 0.8 + r() * 1.4, vx: (r() - 0.5), life: 1.8, size: 0.05, color: '#ffe2a0', bright: 1.3 })); },
    4: () => { lie.u.uClay.value = 0; lie.remove(); adam = new Person('adam', mx, mz, { birth: 0.4 }); bg(adam.a.birth(0.9)); adam.face('side', true); play('light'); bg(word('亞當', me.p.x + 2.3, 2.5, -3.6, { size: 0.21, color: '#b8522a', glow: 0.55, seed: 21, from: 'ground' }).form(2.4)); },
  } });
  await fade(1, 1.5, '#fff3d6');
}

// ═════════ 伊甸園（三、五、七幕共用的場景）═════════
export const edenH = (x, z) => { const s = z + 11 + Math.sin(x * 0.3) * 1.1; if (s < 0) return -2; return 0.25 + smooth(0.6, 2.6, s) * 0.5 + (vnoise(x * 0.2 + 11, z * 0.24) > 0.68 && s > 4 ? 0.25 : 0) + smooth(7.5, 4, Math.hypot(x - 16, (z + 3) * 1.3)) * 0.5; };
export const GROVE = [[-9.6, -5.2, 'cypress:3'], [-6.4, -4.6, 'olive'], [-2.6, -6.4, 'palm'], [0.4, -4.4, 'fig'], [3.6, -3.7, 'apple'], [5.8, -7, 'cypress:1'], [7.6, -3.9, 'pomegranate'], [9, -7.4, 'palm'], [16, -8, 'cypress:2'], [23.6, -4, 'orange'], [26.2, -6.6, 'palm'], [28.6, -4, 'fig'], [31.4, -5.6, 'cypress:4'], [-4.6, -8.2, 'orange'], [1.8, -8.4, 'apple'], [12.4, -9, 'olive'], [20.6, -9, 'fig'],
  [-4, 5.8, 'bush:1'], [2.4, 6.1, 'bush:4'], [9.4, 5.9, 'bush:3'], [14, 6.2, 'bush:2'], [21.4, 5.9, 'bush:5'], [-1.2, -3.6, 'bush:6'], [10, -3.4, 'bush:7'], [22, -3.2, 'bush:8']];
export function garden(grown = true, e = EDEN) {
  begin(e, { pitch: 10, up: 1.9, half: 4.9 }); sunOn(-0.1, view.portrait ? 0.19 : 0.18); setMood('eden');
  const tr = makeTerrain({ x0: -20, w: 58, z0: -13, d: 25, h: edenH, green: grown ? 1 : 0 }); makeWater({ heightTex: tr.htex, hBox: tr.hBox }); skyline(6, true); makeFlora(1250, { x0: -14, x1: 33, z0: -9, z1: 7, minH: 0.45, flowers: 0.5, crop: 0.06, s: 0.74 });
  const trees = plant(GROVE, !grown), [life, know] = plant([[12.6, -4.5, 'great:life', 0.74], [19.6, -4.5, 'great:know', 0.74]], !grown), sh = [[-3, -2.6], [5.4, -3], [15.6, -3.4], [25, -3]].map(([x, z]) => shaft(x, z, { k: 0.16, w: 2.4 })), g = { tr, trees, life, know, sh, glow: { l: 1, k: 1 } };
  if (grown) sh.forEach(b => bg(b.show(0.1)));
  onUpdate(dt => { const q = 0.5 + 0.5 * Math.sin(G.time * 1.3); life.u.uTint.value.set('#ffe28a').multiplyScalar((0.05 + 0.05 * q) * g.glow.l); know.u.uTint.value.set('#a050c0').multiplyScalar((0.03 + 0.04 * (1 - q)) * g.glow.k);
    if (life.mesh.visible && R() < dt * 9 * g.glow.l) P().emit({ x: 12.6 + (R() - 0.5) * 6, y: 2.6 + R() * 4, z: -4.2, vy: -0.35, life: 3, size: 0.05, color: '#ffeeb0', bright: 1.2, sw: 0.5 }); if (R() < dt * 5) P().emit({ x: rig.x + (R() - 0.5) * 16, y: 1 + R() * 4, z: -4 + R() * 7, vy: 0.1, life: 3.4, size: 0.04, color: '#fff4c0', bright: 0.9, sw: 0.6 }); }); return g;
}
export const flies = (n, x) => Array.from({ length: n }, (_, i) => { const a = new Actor('beast:butterfly', x + i * 1.5, 0, { fps: 10, anim: true, shadow: false, birth: 0.001 }); bg(a.birth(1)); const h = { x: a.p.x, z: -1.6 + (i % 3) * 1.7 }; onUpdate(dt => { a.frame(dt); a.p.set(h.x + Math.sin(G.time * 0.6 + i * 2) * 1.5, groundAt(h.x, h.z) + 1.1 + Math.sin(G.time * 2 + i) * 0.4, h.z + Math.cos(G.time * 0.5 + i) * 0.7); }); return a; });
export async function dropFruit(x, z, y0 = 3.4) { const f = new Actor('fruit', x, z, { y: groundAt(x, z) + y0, shadow: false, scale: 0.85 }), gy = groundAt(x, z); await tween(0.75, t => f.p.y = gy + y0 - (y0 - 1) * t * t, t => t); play('pop'); P().burst(14, (i, r) => ({ x, y: gy + 1.2, z: z + 0.1, vx: (r() - 0.5) * 2, vy: 1 + r() * 1.6, g: 3, life: 0.9, size: 0.06, color: '#ffb07a', bright: 1.2 })); await wait(1.1); f.remove(); }

// ═════════ 三　伊甸園 ═════════
async function eden() {
  const g = garden(false, { ...EDEN, sat: 1, key: '#ffdf9e', bot: '#ffeec0' }); const adam = new Person('adam', -8.4, 0.4); adam.follow(1.4); spawn(-7, 1.2, { bounds: [-9.6, 24, -3, 4.4], dir: 'side' }); snapCamera(); await title(3);
  const spread = (x0, x1, d) => { let q = 0; return tween(d, t => { const X = lerp(x0, x1, t); for (let i = 0; i < 24; i++) { q += 2.4; g.tr.paint(X - R() * 6, -9 + R() * 17, 3, 0.45); } }, t => t); };
  const growTo = x => [...g.trees].sort((a, b) => a.p.x - b.p.x).filter(t => t.p.x < x && !t.mesh.visible).forEach((t, i) => bg(wait(i * 0.2).then(() => t.grow(1.6))));
  const name = word('伊甸', -4.6, 3, -5.2, { size: 0.26, color: '#2f9a4c', glow: 0.6, seed: 31, from: 'ground' });
  await say(8, { hold: 1.4, hooks: { 0: () => { play('light'); bg(name.form(2.4)); bg(camTo({ shiftX: 2.4 }, 2.5)); }, 1: () => { play('rise'); bg(spread(-2, 9, 4.5)); }, 2: () => { adam.ai = null; bg(adam.go(-3.6, 0.6).then(() => adam.follow(1.4))); } } });
  bg(camTo({ shiftX: 0 }, 2)); await toMarker(1.6, 1, '往東走，進到園子裡'); bg(name.fade());
  await say(9, { to: 4, hold: 1, keep: true, hooks: {
    0: () => { play('rumble'); bg(spread(4, 36, 5)); growTo(12); g.sh.forEach((b, i) => bg(wait(1 + i * 0.6).then(() => b.show(2)))); }, 1: () => growTo(40), 2: () => { play('rise'); flies(5, 0); petals(70, 2); flock('bluebird', 4, { y: 4.4, z: -5, s: 0.8 }); },
    3: () => g.trees.filter(t => t.p.z < -3.4 && t.p.z > -4.8 && t.p.x < 9).forEach(t => P().burst(18, (i, r) => ({ x: t.p.x + (r() - 0.5) * 3, y: t.p.y + 2.6 + r() * 2, z: t.p.z + 0.3, vy: 0.3, life: 2, size: 0.07, color: '#ffc05a', bright: 1.4 }))), 4: () => { bg(dropFruit(me.p.x + 0.6, me.p.z)); bg(wait(0.4).then(() => dropFruit(adam.p.x, adam.p.z + 0.1))); } } });
  await toMarker(16, 1.4, '走到園子當中'); face('up'); bg(camTo({ half: 6.6, dist: 23, up: 2.7 }, 3));
  await say(9, { from: 5, hold: 3, hooks: { 1: () => 0, 6: () => { play('light'); bg(g.life.grow(3)); P().burst(130, (i, r) => ({ x: 12.6 + (r() - 0.5) * 5, y: 0.9 + r(), z: -4.2, vy: 1 + r() * 2.6, life: 2.6, size: 0.06, color: '#ffe9a0', bright: 1.3 })); }, 7: () => { play('low'); bg(g.know.grow(3)); P().burst(110, (i, r) => ({ x: 19.6 + (r() - 0.5) * 5, y: 0.9 + r(), z: -4.2, vy: 1 + r() * 2.2, life: 2.6, size: 0.06, color: '#c08af0', bright: 1.1 })); } } });
  await fade(1, 1.5, '#fff3d6');
}

// ═════════ 四　四道河 ═════════
const BR = [5, 14, 23, 32], BANK = -6.8;
const inRiver = (x, z) => { const c = -4.9 + Math.sin(x * 0.35) * 0.3; if (x > -7.6 && x < 33.4 && Math.abs(z - c) < 1.95) return true; if (z < c) for (let i = 0; i < 4; i++) if (Math.abs(x - BR[i] - Math.sin(z * 0.32 + i * 2) * 1.1 - Math.sin(-6 * 0.32 + i * 2) * -1.1) < (i === 3 ? 2.7 : 1.75)) return true; return false; };
const riverH = (x, z) => { if (x > -11 && x < -2.6 && z < -7) return 4.25 + (z < -9 ? 0.5 : 0); if (inRiver(x, z)) return -1; return 0.75 + (vnoise(x * 0.21 + 5, z * 0.24) > 0.7 ? 0.25 : 0) + smooth(-14, -19, z) * vnoise(x * 0.2, z * 0.2) * 3 + (x <= -11 ? 1.5 : 0); };
async function rivers() {
  begin({ ...EDEN, bot: '#d6ecec', fog: '#c8e4e0', spark: 0.9, dof: 0.4, deep: '#1a6fae', shallow: '#5cc4dc', fogN: 22, fogF: 80 }, { pitch: 25, up: 2, half: 5.4, dist: 20 }); setMood('sea'); const tr = makeTerrain({ x0: -20, w: 64, z0: -20, d: 32, h: riverH, sandTo: -0.4 }), w = makeWater({ heightTex: tr.htex, hBox: tr.hBox }); w.u.front.value = -12; w.u.flow.value = 0.8; w.u.bank.value = BANK; w.u.rise.value = 0.4; skyline(6, true);
  makeFlora(1300, { x0: -11, x1: 40, z0: -17, z1: 7, minH: 0.45, flowers: 0.32, crop: 0.05, s: 0.74 }); const fall = waterfall(-5.1, -6.93, 3, 4.35);
  const trees = plant([[-9.4, -4.6, 'fig'], [-1.4, -8.2, 'apple'], [1.6, -10.4, 'orange'], [8.6, -9.6, 'pomegranate'], [10.6, -12.6, 'olive'], [17.6, -8.6, 'palm'], [11.4, -7.6, 'palm', 0.9], [18.8, -11.4, 'palm'], [20, -8, 'cypress:1'], [26.2, -8.2, 'cypress:2'], [27.4, -11, 'cypress:3'], [19.6, -13.6, 'cypress:4'], [29.4, -7.4, 'reeds:1'], [35, -7.2, 'reeds:2'], [35.8, -9.4, 'reeds:3'], [28.6, -10, 'reeds:4'], [36.4, -4.4, 'reeds:5'], [37.4, -6.6, 'olive'], [-6.6, 5.8, 'bush:1'], [10, 6, 'bush:2'], [19, 6, 'bush:3'], [28, 6, 'bush:4'], [0.6, 5.6, 'rock:2']], true);
  spawn(-7, 0.6, { bounds: [-9.4, 33.4, -2.3, 4.4], dir: 'side' }); snapCamera(); const fr = { x: -12, to: -12, sp: 4.4, lead: false };
  onUpdate(dt => { if (fr.lead) fr.to = Math.max(fr.to, me.p.x + 7); fr.x = Math.min(fr.to, fr.x + fr.sp * dt); w.u.front.value = fr.x; const moving = fr.x < fr.to - 0.05;
    if (fr.x > -9) for (let i = 0; i < 5; i++) { const x = fr.x - R() * 6, z = BANK - 11 + R() * 24; if (x > -11) tr.paint(x, z, 2.6, 0.22); }
    if (moving) for (let i = 0; i < 2; i++) P().emit({ x: fr.x + (R() - 0.5), y: 0.1, z: -4.9 + (R() - 0.5) * 3.2, vx: 1.6, vy: 1 + R() * 2, g: 7, life: 0.9, size: 0.07, color: '#f0feff', bright: 0.95, solid: 0.7 });
    if (fall.u.k.value > 0.9 && R() < dt * 40) P().emit({ x: -5.1 + (R() - 0.5) * 2.4, y: 0.1, z: -6.4, vx: (R() - 0.5) * 1.4, vy: 0.8 + R() * 1.4, vz: 0.6, g: 3, life: 1.3, size: 0.08, color: '#ffffff', bright: 0.6, solid: 0.4 });
    trees.forEach(t => { if (!t.mesh.visible && t.p.x + Math.max(0, BANK - t.p.z) * 0.6 < fr.x - 1.5) bg(t.grow(1.5)); }); });
  await title(4);
  await say(10, { hold: 1.4, hooks: { 0: () => { play('bigsplash'); bg(tween(1.6, t => fall.u.k.value = t, t => t * t)); bg(wait(1.2).then(() => fr.to = 0)); }, 1: () => { play('rise'); fr.to = 3; }, 2: () => { fr.sp = 6; fr.to = 8; bg(camTo({ half: 6.4, dist: 23, shiftX: 2.4 }, 3)); } } });
  fr.sp = 4.6; fr.lead = true; bg(camTo({ half: 5.2, dist: 19, shiftX: 0 }, 2.5));
  let lastWord; const river = (i, t, now, o) => { if (lastWord) bg(lastWord.fade(1)); const q = word(t, BR[i], 3.3, -7.1, { size: t.length > 2 ? 0.2 : 0.25, color: '#ffffff', glow: 0.4, seed: 40 + i * 5, from: 'ground', ...o }); let g; if (now) { g = tag(now, v => v.set(BR[i], 1.9, -7.1)); onUpdate(() => { g.on = Math.abs(me.p.x - BR[i]) < 4; g.upd(); }); } lastWord = q; return q.form(2.2); };
  const gem = (n, t, l) => l.forEach(([x, z], i) => { const a = new Actor('gem:' + n, x, z, { birth: 0.001, edge: '#fff2c0' }); bg(wait(i * 0.25).then(() => { play('star'); return a.birth(1.2); })); if (i === 0) { const k = tag(t, v => v.set(x, a.p.y + 1.6, z)); onUpdate(() => { k.on = Math.abs(me.p.x - x) < 5 && Math.abs(me.p.x - BR[0]) < 5; k.upd(); }); } onUpdate(dt => { if (R() < dt * 1.6) P().emit({ x: x + (R() - 0.5) * 1.2, y: a.p.y + 0.4 + R() * 0.7, z: z + 0.2, vy: 0.15, life: 0.7, size: 0.09, color: '#fffbe0', bright: 1.8 }); }); });
  await toMarker(5, 0.4, '沿著河岸往前走', { color: '#d8f6ff' }); face('up');
  await say(11, { hold: 0.8, hooks: { 0: () => { play('splash'); bg(river(0, '比遜')); }, 3: () => gem('gold', '金子', [[7.4, -1.9], [2.6, -2], [8.6, 1.8]]) } });
  await say(12, { hold: 1.8, hooks: { 2: () => gem('pearl', '珍珠', [[3, 2.6], [6.9, 2.9]]), 3: () => gem('onyx', '紅瑪瑙', [[1.2, 0.6], [9.4, -0.4]]) } });
  await toMarker(14, 0.4, '第二道河', { color: '#d8f6ff' }); face('up'); const li = new Actor('beast:lion', 17.8, -1.4, { birth: 0.001 }); bg(li.birth(1.4)); wander(li, 1.2, 0.6); await say(13, { hold: 1.6, hooks: { 1: () => { play('splash'); bg(river(1, '基訓')); } } });
  await toMarker(23, 0.4, '第三道河', { color: '#d8f6ff' }); face('up'); const de = new Actor('beast:deer', 26.6, -1.6, { birth: 0.001, flip: true }); bg(de.birth(1.4)); wander(de, 1.2, 0.6); await say(14, { to: 2, hold: 1.4, keep: true, hooks: { 1: () => { play('splash'); bg(river(2, '底格里斯', '', { size: 0.17 })); } } });
  await toMarker(31, 0.6, '第四道河', { color: '#d8f6ff' }); face('up'); const st = new Actor('sky:stork', 28.4, -1.8, { birth: 0.001, fps: 2, anim: true }); bg(st.birth(1.4)); onUpdate(dt => st.frame(dt)); flock('dove', 4, { y: 5 });
  await say(14, { from: 3, hold: 2.6, hooks: { 4: () => { play('splash'); bg(river(3, '幼發拉底', '', { size: 0.18 })); bg(camTo({ half: 7, dist: 25, up: 2.8 }, 4)); } } });
  await fade(1, 1.5, '#fff3d6');
}

// ═════════ 五　吩咐 ═════════
async function command() {
  const g = garden(); flies(5, 2); flock('dove', 3, { y: 5 }); const adam = new Person('adam', 0.8, 0.4); adam.follow(1.4); spawn(2.2, 1.4, { bounds: [-6, 25, -3, 4.4], dir: 'side' }); snapCamera(); await title(5);
  await say(15, { hold: 1.2, keep: true, hooks: { 2: () => play('chime') } });
  // 修理：和亞當一起照顧幼苗
  const beds = [[5.8, 2.3], [9.4, 1.6], [13.6, 2.6]].map(([x, z]) => { const a = [-0.55, 0, 0.6].map((d, i) => new Actor('sprout', x + d, z + (i % 2) * 0.35, { shadow: false })); a.forEach(q => q.u.uFrame.value = 0); return { x, z, y: groundAt(x, z), a, on: true }; }); let n = 0;
  const txt = () => goal(`和亞當一起修理園子　${n}／3`); txt();
  const off = onUpdate(() => { let best; for (const b of beds) if (b.on) { if (!best) best = b; if (near(b.x, b.z, 1.4)) { b.on = false; n++; play('rise'); adam.ai = null; bg(adam.go(b.x - 1.1, b.z - 0.5).then(() => { adam.look('side'); return wait(1); }).then(() => adam.follow(1.4))); let k = 0; bg(tween(2.2, t => { const f = Math.min(3, Math.floor(t * 4)); if (f !== k) { k = f; play('pop'); } b.a.forEach(q => q.u.uFrame.value = f); }, t => t)); P().burst(46, (i, r) => ({ x: b.x + (r() - 0.5) * 2, y: b.y + 0.1, z: b.z + 0.2, vy: 0.8 + r() * 1.6, life: 1.8, size: 0.06, color: r() < 0.6 ? '#c8f58a' : '#a8e4ff', bright: 1.2 })); txt(); } } pointer(best); });
  await until(() => n >= 3); off(); pointer(null); goal(''); await wait(2.4);
  await say(16, { hold: 0.8, keep: true, hooks: { 1: () => { play('chime'); g.trees.filter(t => t.p.z < -3.3 && t.p.z > -5).forEach(t => P().burst(16, (i, r) => ({ x: t.p.x + (r() - 0.5) * 3, y: t.p.y + 2.4 + r() * 2, z: t.p.z + 0.4, vy: 0.2, life: 2.6, size: 0.07, color: '#ffc05a', bright: 1.4 }))); } } });
  // 隨意吃：走到樹下就有果子落下
  const picks = [[7.6, -1.9], [3.6, -1.8], [0.4, -2.2]].map(([x, z]) => ({ x, z, y: groundAt(x, z), on: true })); let m = 0; const txt2 = () => goal(`走到果樹下，摘果子吃　${m}／3`); txt2();
  const off2 = onUpdate(() => { let best; for (const t of picks) if (t.on) { if (!best) best = t; if (near(t.x, t.z, 1.2)) { t.on = false; m++; bg(dropFruit(me.p.x, me.p.z + 0.1)); bg(wait(0.5).then(() => dropFruit(adam.p.x, adam.p.z + 0.1))); txt2(); } } pointer(best); });
  await until(() => m >= 3); off2(); pointer(null); goal(''); await wait(1.8);
  // 只有這一棵
  me.speed = 3.9; await toMarker(18.6, 0.2, '走到園子當中的那棵樹前', { color: '#d8b4ff' }); me.speed = 3.5; adam.ai = null; bg(adam.go(17, 0.4).then(() => adam.look('up'))); face('up'); setMood('void'); bg(tweenEnv({ sat: 0.72, keyI: 1.2, hemiI: 1, key: '#c8b8ff', vig: 0.75, rays: 0, top: '#33446e', mid: '#7a86a8', bot: '#c0b4c4', fog: '#a8a4b8' }, 3)); bg(camTo({ half: 5, dist: 18, up: 2.6, shiftX: 0.6, pitch: 7 }, 3)); g.glow.l = 0.3; bg(tween(3, t => g.glow.k = 1 + t * 3));
  await say(17, { hold: 2.6, hooks: { 0: () => play('low'), 3: () => { play('low'); petals(60, 19, 9, ['#7c62a8', '#523f86', '#b295d0']); } } });
  bg(tween(2, t => g.glow.k = 4 - 3 * t)); setMood('eden'); await tweenEnv({ ...EDEN }, 2.4); await fade(1, 1.4, '#fff3d6');
}

// ═════════ 六　起名 ═════════
const KIND = { sheep: ['羊', '雲朵', '咩咩'], lion: ['獅子', '金鬃', '大貓'], elephant: ['象', '長鼻子', '大耳朵'], deer: ['鹿', '樹角', '快腿'], dove: ['鴿子', '白羽', '咕咕'] }, OTHERS = { ox: '牛', donkey: '驢', fox: '狐狸', rabbit: '兔子', stork: '鸛鳥' };
async function naming() {
  begin({ ...EDEN, bot: '#e8eecc' }, { pitch: 10, up: 1.9, half: 4.9 }); sunOn(-0.1, view.portrait ? 0.19 : 0.18); setMood('life'); const tr = makeTerrain({ x0: -20, w: 50, z0: -12, d: 24, h: (x, z) => meadowH(x - 30, z), green: 1 }); makeWater({ heightTex: tr.htex, hBox: tr.hBox }); skyline(7, true); makeFlora(1050, { x0: -16, x1: 26, z0: -8, z1: 7, minH: 0.45, flowers: 0.4, crop: 0.05, s: 0.74 });
  plant([[-8, -5.6, 'fig'], [-3.4, -6.6, 'palm'], [2.4, -6, 'apple'], [9.4, -6.6, 'olive'], [15.4, -5.8, 'orange'], [20, -6.4, 'palm'], [-6, 5.8, 'bush:2'], [6, 6.1, 'bush:3'], [14, 6, 'bush:1']]);
  const adam = new Person('adam', 5, 0.2); adam.face('side'); spawn(-3, 1.2, { bounds: [-7, 14, -3.4, 4.4], dir: 'side' }); snapCamera(); await title(6);
  await toMarker(3.2, 1.3, '走到亞當身邊'); face('side'); bg(camTo({ half: 4, dist: 15, shiftX: 1.6 }, 2.5)); setMood('rest'); await say(18, { hold: 1.4 });
  bg(camTo({ half: 5, dist: 18, shiftX: 2.8 }, 2.5)); setMood('life'); const spot = { x: 8.2, z: 0.5 };
  const cast = Object.keys(KIND).map((k, i) => { const bird = k === 'dove', a = new Actor((bird ? 'sky:' : 'beast:') + k, 17 + i * 2.4, bird ? -1 : -0.6 - (i % 2) * 1.6, { flip: true, y: bird ? 3 : undefined }); a.kind = k; a.bird = bird; a.flip = true; if (!bird) { wander(a, 0.4, 2.1); a.goto = { x: a.p.x, z: a.p.z }; } else { a.goto = { x: a.p.x, z: -1 }; onUpdate(dt => { a.anim = true; const dx = a.goto.x - a.p.x, d = Math.abs(dx); if (d > 0.1) { a.p.x += Math.sign(dx) * Math.min(d, 2.6 * dt); a.flip = dx < 0; } a.p.z += (a.goto.z - a.p.z) * Math.min(1, dt * 2); a.p.y = lerp(a.p.y, groundAt(a.p.x, a.p.z) + 1.3 + Math.sin(G.time * 2) * 0.2, 1 - Math.exp(-3 * dt)); a.frame(dt); }); } return a; });
  const label = (a, text) => { const t = tag(text, v => v.set(a.p.x, a.p.y + a.h + 0.3, a.p.z)); a.tag = t; onUpdate(() => t.upd()); return t; };
  await say(19, { to: 4, hold: 0.6, keep: true, hooks: { 1: () => { play('rise'); cast.forEach((a, i) => a.goto = { x: 10.6 + i * 2.1, z: -0.8 - (i % 2) * 1.4 }); }, 2: () => { flock('bluebird', 5, { y: 5, dir: -1 }); play('bird'); } } });
  input.lock = true; S.names ||= {}; makeRoom();
  for (const [i, a] of cast.entries()) { // 一隻一隻走到面前，由玩家替牠起名
    a.goto = { ...spot }; await until(() => Math.hypot(a.p.x - spot.x, a.p.z - spot.z) < 0.35); a.flip = true; const q = label(a, '？'); q.on = true; play('chime'); const got = await askName(KIND[a.kind]); S.names[a.kind] = got; S.onName?.(); q.e.textContent = got; play('light'); adam.look('side');
    P().burst(46, (k, r) => ({ x: a.p.x + (r() - 0.5) * a.w, y: a.p.y + r() * a.h, z: a.p.z + 0.2, vy: 1 + r() * 1.6, vx: (r() - 0.5) * 1.5, life: 1.4, size: 0.07, color: '#ffe2a0', bright: 1.3 })); if (!a.bird) { const y = { t: 0 }; const o = onUpdate(dt => { y.t += dt; a.hop = 0; a.mesh.position.y += Math.sin(Math.min(1, y.t / 0.5) * Math.PI) * 0.09; if (y.t > 0.5) o(); }); }
    await wait(1.2); a.goto = { x: 6.2 + i * 2.6, z: -3.2 + (i % 2) * 0.4 }; if (i < cast.length - 1) await wait(0.5);
  }
  input.lock = false; measure(); await say(19, { from: 5, hold: 1.4 });
  const more = Object.keys(OTHERS).map((k, i) => { const a = new Actor((k === 'stork' ? 'sky:' : 'beast:') + k, 20 + i * 1.6, 1.8 + (i % 2) * 1.2, { flip: true }); a.kind = k; wander(a, 0.5, 2.6); a.goto = { x: 7.6 + i * 2.5, z: 1.6 + (i % 2) * 1.5 }; label(a, OTHERS[k]).on = true; return a; });
  const every = [...cast, ...more]; let pair = [];
  await say(20, { hold: 2.6, hooks: {
    0: () => { cast.forEach(a => a.tag.on = false); play('rise'); bg(camTo({ half: 7.4, dist: 25, shiftX: 5.6, up: 2.4 }, 3)); },
    2: () => { more.forEach(a => a.tag.on = false); cast.forEach(a => a.tag.on = true); play('chime'); },
    3: () => { setMood('rest'); every.forEach(a => a.tag.on = false); pair = every.filter(a => !a.bird).map(a => { const b = new Actor(a.name, a.p.x + (a.w * 0.5 + 0.7), a.p.z - 0.25, { birth: 0.001, scale: 0.92 }); bg(b.birth(1.2)); wander(b, 0.3, 1.4); b.goto = { x: b.p.x, z: b.p.z }; return [a, b]; }); bg(wait(1.4).then(() => pair.forEach(([a, b], i) => { a.goto = { x: 26 + i, z: a.p.z }; b.goto = { x: 27.4 + i, z: b.p.z }; }))); },
    4: () => { bg(camTo({ half: 3.7, dist: 14, shiftX: 1.4, up: 1.5 }, 4)); bg(tweenEnv({ ...EDEN, sat: 0.86, keyI: 1.9, key: '#ffd8a0', mid: '#c8c4b8', bot: '#ffe0b0', fog: '#e6d8b8' }, 4)); adam.face('down'); },
  } });
  await fade(1, 1.6, '#2a2036');
}

// ═════════ 七　骨中的骨 ═════════
async function two() {
  const g = garden(true, { ...EDEN, ...DUSK, sat: 1.05 }); refs.sky.u.sunOn.value = 0; setMood('night'); g.glow.l = 0.6; const ax = 5, az = 0; const adam = new Person('adam', ax, az); spawn(1.8, 1.3, { bounds: [-3, 13, -2.6, 4.2], dir: 'side' }); snapCamera(); await title(7);
  await toMarker(3, 1.2, '走近亞當', { color: '#cddcff' }); face('side'); bg(camTo({ half: 4, dist: 15, shiftX: 2.4, up: 1.7 }, 3)); const gy = groundAt(ax, az); let lie; const lt = { k: 0, x: ax, y: gy + 0.7, z: az + 0.3, c: '#ffe2a0' }, rib = { k: 0 };
  onUpdate(dt => { lampA.position.set(lt.x, lt.y + 0.7, lt.z + 0.8); lampA.color.set(lt.c); lampA.distance = 8; lampA.intensity = 5 * lt.k; if (rib.k > 0) for (let i = 0; i < 4; i++) { const a = -0.5 + R() * 2.4; P().emit({ x: lt.x + Math.cos(a) * 0.42, y: lt.y + Math.sin(a) * 0.42, z: lt.z, vy: 0.08, life: 0.45, size: 0.06, color: '#fff2c8', bright: 1.5 * rib.k }); } });
  g.sh.forEach(b => bg(b.hide(3))); await say(21, { hold: 1.6, hooks: {
    0: () => { bg(tweenEnv({ ...NIGHT, sat: 1.05, stars: 1 }, 4)); bg(moonTo(0.1, view.portrait ? 0.2 : 0.19, 4, 1)); play('breath'); },
    1: () => { adam.a.mesh.visible = false; lie = new Actor('human:adam:lie', ax, az, { birth: 0.3 }); onUpdate(() => lie.frame(0)); bg(lie.birth(1)); },
    2: () => { play('chime'); bg(tween(2, t => { lt.k = t; rib.k = t; })); bg(tween(3, t => { lt.y = gy + 0.7 + t * 1.3; })); },
    4: () => { play('heart'); P().burst(50, (i, r) => ({ x: ax - 0.2 + r() * 0.6, y: gy + 0.5, z: az + 0.2, vy: 0.4 + r() * 0.7, life: 1.8, size: 0.05, color: '#ffc6a0', bright: 1.2 })); } } });
  const ex = 9.6, ez = 0.2, ey = groundAt(ex, ez); let eve;
  await say(22, { to: 2, hold: 1.4, keep: true, hooks: {
    0: () => { bg(camTo({ shiftX: 5 }, 3)); bg(tween(3.2, t => { lt.x = lerp(ax, ex, t); lt.y = lerp(gy + 2, ey + 1, t) + Math.sin(t * Math.PI) * 0.9; })); },
    2: () => { play('light'); rib.k = 0; eve = new Person('eve', ex, ez, { birth: 0.001, sp: 1.7 }); eve.face('down'); bg(eve.a.birth(3)); P().burst(220, (i, r) => { const a = r() * 6.28, d = 1.5 + r() * 4; return { x: ex + Math.cos(a) * d, y: ey + 0.2 + r() * 3.4, z: ez + Math.sin(a) * d * 0.5, to: { x: ex + (r() - 0.5) * 0.6, y: ey + 0.2 + r() * 1.6, z: ez + 0.1 }, life: 2 + r() * 1.6, size: 0.045 + r() * 0.04, color: r() < 0.6 ? '#ffe6b8' : '#ffc6c4', bright: 1 }; });
      bg(wait(1.6).then(() => tweenEnv({ ...EDEN, ...DAWN, bot: '#ffd8a0', hemiI: 1.25, keyI: 1.95, rays: 0.1, bloom: 0.35, stars: 0, sat: 1.08 }, 6))); bg(moonTo(0.5, -0.1, 5, 0)); refs.sky.u.sunOn.value = 1; Object.assign(sky, { sa: 0.02, se: -0.12 }); bg(wait(2).then(() => sunTo(-0.02, view.portrait ? 0.16 : 0.15, 9, 1))); setMood('eden'); } } });
  // 領她到那人跟前：陪她走
  bg(camTo({ shiftX: 1.2 }, 3)); bg(tween(4, t => lt.k = 1 - t * 0.6)); const end = { x: ax + 1.5, z: az + 0.15 }; eve.ai = () => { if (eve.p.x > end.x + 0.1) eve.to = near(eve.p.x, eve.p.z, 2.6) ? { ...end } : null; if (!eve.to) eve.look('down'); };
  bg(wait(1.5).then(() => { play('chime'); lie.remove(); adam.a.mesh.visible = true; bg(adam.a.birth(0.8)); adam.face('side'); }));
  await say(22, { from: 3, hold: 0.8, keep: true }); goal('陪她走到那人跟前'); const pt = onUpdate(() => pointer({ x: eve.p.x - 0.3, y: 0, z: eve.p.z + 1.3 })); await until(() => eve.p.x < end.x + 0.15); pt(); pointer(null); goal(''); eve.ai = null; eve.to = null; eve.face('side', true); play('chime'); input.lock = true; me.auto = { x: ax + 3.7, z: 1.9 }; bg(camTo({ shiftX: -2.7 }, 2)); bg(until(() => !me.auto).then(() => face('side', true))); await wait(1.4);
  const name = word('女人', ax + 1, 5.1, -2.9, { size: 0.24, color: '#d02c5c', glow: 0.4, seed: 61 });
  await say(23, { hold: 1.8, hooks: { 1: () => { play('light'); petals(50, ax + 1, 9); }, 2: () => play('heart'), 3: () => bg(name.form(2.4)) } });
  const ring = beam(ax + 0.75, az + 0.1, { h: 8, w: 3.4, k: 0.4 });
  await say(24, { hold: 2, hooks: { 2: () => { adam.sp = eve.sp = 0.8; bg(adam.go(ax + 0.35, az).then(() => adam.face('down'))); bg(eve.go(ax + 1.15, az).then(() => eve.face('down'))); }, 3: () => { play('light'); bg(ring.show(2)); petals(90, ax + 1, 11); } } });
  bg(name.fade()); bg(ring.hide(2)); bg(tweenEnv({ ...EDEN }, 5)); flies(6, 0); flock('dove', 6, { y: 5 }); flock('bluebird', 4, { y: 4.4, dir: -1 }); [['sheep', -0.6, -2.4], ['deer', 9.6, -2.6], ['rabbit', 8.4, 2.6], ['lion', 12.4, -1.6]].forEach(([k, x, z]) => { const a = new Actor('beast:' + k, x, z, { birth: 0.001 }); bg(a.birth(1.6)); wander(a, 1.4, 0.6); });
  bg(camTo({ half: 7.8, dist: 28, shiftX: 1.6, up: 3, pitch: 10 }, 8)); await say(25, { hold: 5, hooks: { 2: () => { play('light'); petals(120, 9, 22); } } });
  await fade(1, 1.6, '#fff3d6');
}

export const SCENES = [rest, dust, eden, rivers, command, naming, two];
