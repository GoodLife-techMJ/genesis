// 創世記第一章：六日，六個場景。每個函式就是一日的劇本，由上往下讀就是流程。
import { T, G, env, setEnv, tweenEnv, tween, wait, until, bg, onUpdate, rig, clamp, lerp, smooth, easeOut, flash, sunScreen, snapCamera, lampA, view } from './engine.js';
import { refs, makeWater, makeTerrain, makeFlora, makeCloud, Actor, beam, glyph, ripple, groundAt } from './world.js';
import { S, say, goal, dayCard, tag, pointer } from './story.js';
import { spawn, me, input, face } from './hero.js';
import { play, setMood } from './audio.js';
import { R, P, VOID, LIGHT, DUSK, NIGHTFALL, DAWN, MIST, BLUE, DIM, NIGHT, near, fade, open, toMarker, eveningMorning, dirOf, sky, applySky, sunTo, moonTo, begin, camTo, title, vnoise, skyline, KINDS, plant, splash, fishes, flock, breach, meadowH, wander } from './stagecraft.js';

// ═════════ 第一日　光 ═════════
async function day1() {
  begin(VOID, { pitch: 9, up: 2.2, half: 4.4 }); const w = makeWater(); setMood('void'); spawn(0, 0.5, { water: true, bounds: [-6, 24, -3, 3.4] }); snapCamera();
  S.day = 1; S.onDay?.(1); flash.black = 1; flash.white = 0; bg(open(4)); await wait(1.6); await say(1, { hold: 2 }); bg(dayCard(1)); await wait(2.6);
  await say(2, { to: 1, hold: 0.3, keep: true });
  // 神的靈運行在水面上：一陣看得見的風
  const sp = { x: 3, z: -1, k: 0, gx: 3 }; w.u.glow.value = new T.Color('#bcd4ff');
  const heads = Array.from({ length: 7 }, (_, i) => ({ a: i * 0.9, r: 1 + (i % 3) * 0.8, y: 0.25 + (i % 4) * 0.4, s: 1 + (i % 2) * 0.5 }));
  const offSp = onUpdate(dt => {
    sp.x = lerp(sp.x, sp.gx, 1 - Math.exp(-0.9 * dt)); w.u.spirit.value.set(sp.x, sp.z, 0, sp.k * 0.32); lampA.position.set(sp.x, 1.8, sp.z + 0.6); lampA.color.set('#b9d2ff'); lampA.intensity = 5 * sp.k; lampA.distance = 9;
    for (const h of heads) { h.a += dt * h.s * 1.3; const n = 3; for (let i = 0; i < n; i++) { const a = h.a - i * 0.02; if (R() < sp.k * 0.55) P().emit({ x: sp.x + Math.cos(a) * h.r * 1.9, y: h.y + Math.sin(a * 2.3 + h.r) * 0.25, z: sp.z + Math.sin(a) * h.r, vx: -Math.sin(a) * 0.5, life: 1.1 + R() * 0.7, size: 0.03 + R() * 0.02, color: '#a9c4ff', bright: 0.62 }); } }
    if (R() < dt * 1.6 * sp.k) ripple(sp.x + (R() - 0.5) * 4, sp.z + (R() - 0.5) * 2, 0.7);
  });
  bg(tween(3, t => sp.k = t)); play('rise'); await say(2, { from: 2, hold: 1.4 });
  goal('跟著水面上的風走'); pointer(null);
  for (const gx of [7.5, 12.5, 17]) { sp.gx = gx; const o = onUpdate(() => pointer({ x: sp.x, y: 0, z: sp.z })); await until(() => near(sp.x, sp.z, 3) && Math.abs(sp.x - gx) < 1.4); o(); }
  pointer(null); goal(''); await wait(0.6);
  // 「要有光」
  const u = refs.sky.u;
  await say(3, { hold: 2.4, hooks: {
    0: () => { bg(tween(1.6, t => { sp.k = 1 - t * 0.85; env.hemiI = lerp(0.55, 0.2, t); env.keyI = lerp(0.7, 0.2, t); })); },
    1: () => { play('light'); input.lock = true; face('up'); offSp(); w.u.spirit.value.w = 0; lampA.intensity = 0; setMood('light');
      sunScreen.pos.set(rig.x, 3, -120); const off = onUpdate(() => sunScreen.pos.set(rig.x, 4, -120)); u.waveDir.value.set(0, 0.03, -1);
      bg(tween(5.5, t => u.wave.value = t, t => t).then(() => { u.wave.value = 0; off(); })); const { fog, ...glowUp } = LIGHT; bg(tweenEnv({ fog: '#e6e2ea' }, 0.8).then(() => tweenEnv({ fog }, 2.4))); bg(tweenEnv({ ...glowUp, rays: 0.3, bloom: 0.6 }, 3.4, t => t * t).then(() => tweenEnv({ rays: 0.12, bloom: 0.45 }, 2.6)));
      bg(wait(1.1).then(() => tween(0.9, t => flash.white = t * 0.34)).then(() => tween(1.6, t => flash.white = 0.34 * (1 - t))));
      P().burst(260, (i, r) => ({ x: me.p.x + (r() - 0.5) * 30, y: 0.1 + r() * 0.6, z: -14 + r() * 14, vx: (r() - 0.5) * 1.2, vy: 0.5 + r() * 2.4, vz: 2 + r() * 3, drag: 0.5, life: 2.5 + r() * 3.5, size: 0.04 + r() * 0.05, color: r() < 0.5 ? '#ffd98a' : '#fff2cc', bright: 0.9, sw: 0.4 })); },
    2: () => { input.lock = false; },
  } });
  const cx = 14; me.bounds = [cx - 9, cx + 9, -3, 3.4];
  onUpdate(dt => { const k = smooth(-2.2, 2.2, rig.x - cx) * env.split; u.splitA.value = Math.atan((cx - rig.x) / 26); if (env.split > 0.01 && !me.end) { env.hemiI = lerp(1.5, 0.62, k); env.keyI = lerp(2.4, 0.9, k); env.rays = 0.12 * (1 - k); env.hemi.set('#fff0cc').lerp(new T.Color('#8096e6'), k); env.key.set('#ffe3a6').lerp(new T.Color('#9db4ff'), k); env.deep.set('#7a4c22').lerp(new T.Color('#050822'), k); env.shallow.set('#d9a45a').lerp(new T.Color('#24337c'), k); env.fog.set('#f8d794').lerp(new T.Color('#141a3c'), smooth(-3, 3, rig.x - cx) * env.split); }
    if (R() < dt * 16) { const L = R() < 0.6; P().emit({ x: L ? cx - R() * 14 : cx + (R() - 0.3) * 2, y: R() * 3, z: -6 + R() * 9, vy: 0.2 + R() * 0.3, life: 3, size: 0.05, color: '#fff0c0', bright: 1.2, sw: 0.3 }); } });
  me.end = false; setEnv({ top2: '#04060f', mid2: '#0a1030', bot2: '#1b2658' });
  await say(4, { hold: 1.6, hooks: { 1: () => { play('rise'); bg(tween(2.6, t => env.split = t)); } } });
  const day = glyph('晝', cx - 6.4, 1.1, -5.2, { size: 0.34, color: '#d8480c', glow: 0.42, seed: 3 }), ngt = glyph('夜', cx + 6.4, 1.1, -5.2, { size: 0.34, color: '#8fa9ff', glow: 1.1, seed: 4 });
  await toMarker(cx - 6, 0.6, '走進光裡'); play('chime'); bg(day.form(2.4)); await say(5, { to: 0, hold: 0.8, keep: true });
  await toMarker(cx + 6, 0.6, '再走進暗裡', { color: '#a9bcff' }); play('chime'); bg(ngt.form(2.4)); await say(5, { from: 1, to: 1, hold: 1.4, keep: true });
  me.end = true; await eveningMorning(5, 2);
}

// ═════════ 第二日　天 ═════════
async function day2() {
  begin(MIST, { pitch: 3.5, up: 1.5, half: 4.4 }); setMood('sky'); const w = makeWater(), c = makeWater({ y: 5.2, ceiling: true, alpha: 0.98, size: 200, z: -40 }); spawn(-3, 0.6, { water: true, bounds: [-8, 16, -3, 3.4] }); snapCamera();
  const cs = skyline(9, false, 0); cs.forEach(q => q.k = 0); const veil = Array.from({ length: 7 }, (_, i) => { const v = makeCloud(1 + i % 4, -10 + i * 4.4, 1.7 + (i % 3) * 0.5, -5.5 - (i % 2) * 2, 0.75, 0.5); v.renderOrder = 6; v.material.depthTest = true; return v; });
  const st = { drip: 1 };
  onUpdate(dt => { veil.forEach((v, i) => { v.position.x += dt * (0.2 + i * 0.03); if (v.position.x > rig.x + 15) v.position.x = rig.x - 15; }); if (st.drip && R() < dt * 26) { const up = R() < 0.4; P().emit({ x: rig.x + (R() - 0.5) * 18, y: up ? 0 : 5, z: -5 + R() * 8, vy: up ? 1.2 : -0.6, g: up ? 0 : 3, floor: 0, life: 2.4, size: 0.06, color: '#dffcff', bright: 0.9, solid: 0.4 }); } });
  await title(2); await toMarker(4, 0.4, '水和水之間，走向那道光', { color: '#bfeaf2', h: 5, w: 1.8, k: 0.4 });
  await say(6, { hold: 1, hooks: { 1: () => { play('rise'); rig.shake = 0.5; bg(tween(3, t => rig.shake = 0.5 * (1 - t))); bg(tween(2.6, t => c.position.y = 5.2 + t * 0.9)); for (let i = 0; i < 6; i++) ripple(4 + (R() - 0.5) * 7, (R() - 0.5) * 5, 1.2); }, 2: () => bg(tween(2.4, t => c.position.y = 6.1 + t * 1.6)) } });
  const lift = P(); const rise = onUpdate(dt => { for (let i = 0; i < 5; i++) lift.emit({ x: rig.x + (R() - 0.5) * 26, y: R() * 2, z: -12 + R() * 15, vy: 4 + R() * 5, life: 1.8, size: 0.05 + R() * 0.05, color: '#e8ffff', bright: 1.3 }); });
  await say(7, { hold: 1.4, hooks: {
    0: () => { play('light'); bg(tween(6, t => { c.position.y = 7.7 + t * 26; c.u.alpha.value = 0.98 * (1 - smooth(0.35, 0.95, t)); })); bg(tweenEnv({ ...BLUE, rays: 0.5 }, 5)); bg(camTo({ up: 3.6, pitch: 3 }, 5)); bg(tween(5, t => veil.forEach(v => v.k = 1 - t))); sunScreen.pos.set(0, 60, -110); },
    2: () => { cs.forEach((q, i) => { q.base = 0.95; q.position.y -= 7; const y = q.position.y; bg(tween(4 + i * 0.3, t => { q.k = t; q.position.y = y + 7 * t; }, easeOut)); }); }, 3: () => { rise(); st.drip = 0; } } });
  bg(camTo({ up: 2.6, pitch: 5 }, 2));
  // 讓水氣升成雲
  const spots = [[-2, -1], [5, 1.4], [11, -1.2]]; let n = 0; goal('走進三處水氣，看它們升成雲　0／3');
  const srcs = spots.map(([x, z]) => { const b = beam(x, z, { color: '#dff8ff', k: 0.4, h: 4, w: 2 }); bg(b.show()); return { x, z, y: 0, b, on: true }; });
  const pf = onUpdate(dt => { let best; for (const s of srcs) if (s.on) { if (R() < dt * 22) P().emit({ x: s.x + (R() - 0.5) * 1.4, y: 0.05, z: s.z + (R() - 0.5) * 0.8, vy: 0.7 + R() * 0.8, life: 2.2, size: 0.1 + R() * 0.08, color: '#eefcff', bright: 0.6, solid: 0.35, sw: 0.5 }); if (!best || Math.abs(s.x - me.p.x) < Math.abs(best.x - me.p.x)) best = s; if (near(s.x, s.z, 1.3)) { s.on = false; n++; play('rise'); bg(s.b.hide()); up(s); goal(n < 3 ? `走進三處水氣，看它們升成雲　${n}／3` : ''); } } pointer(best); });
  const up = s => { P().burst(170, (i, r) => ({ x: s.x + (r() - 0.5) * 1.6, y: r() * 0.8, z: s.z + (r() - 0.5), vy: 3 + r() * 6, vx: (r() - 0.5) * 1.2, vz: -r() * 3, life: 1.6 + r() * 1.4, size: 0.09 + r() * 0.1, color: '#f4fdff', bright: 0.9, solid: 0.5 })); const q = makeCloud(1 + n % 4, s.x * 1.6, 5, -34, 1.5, 0.98); q.k = 0; bg(tween(4.5, t => { q.k = clamp(t * 1.6); q.position.y = 4 + t * (7.6 + n * 1.1); q.scale.setScalar(0.4 + 0.6 * t); }, easeOut)); };
  await until(() => n >= 3); pf(); pointer(null); await wait(2.2);
  const g = glyph('天', clamp(me.p.x, -4, 12), 3.6, -8, { size: 0.42, color: '#1550c8', glow: 0.35, seed: 6 }); rig.maxX = Math.max(rig.x, me.p.x); bg(camTo({ up: 3.2, pitch: 4 }, 2)); bg(g.form(2.6)); play('chime');
  await say(8, { to: 0, hold: 2, keep: true }); await eveningMorning(8, 1);
}

// ═════════ 第三日　地與海 ═════════
const landH = (x, z) => { const s = Math.min(6.8 + Math.sin(x * 0.35) * 1.1 - z, 15.5 + Math.sin(z * 0.6) * 1.3 - x); if (s < 0) return -2; let y = 0.25 + smooth(0.6, 3.2, s) * 0.5; if (z < -5) y += smooth(-5, -12, z) * (1.6 + vnoise(x * 0.16, z * 0.2) * 4.6) * smooth(0, 6, 15 - x); return y + (vnoise(x * 0.3, z * 0.3) > 0.72 && s > 3 && z < 2.5 ? 0.25 : 0); };
async function day3() {
  begin({ ...BLUE, hemiI: 1.45 }, { pitch: 9, up: 1.8 }); setMood('sea'); const O = [0, 0], tr = makeTerrain({ h: landH, rise: 0, origin: O }), w = makeWater({ heightTex: tr.htex, hBox: tr.hBox }); w.u.rise.value = 0; skyline(8, false);
  spawn(-3, 1.5, { water: true, bounds: [-9, 9, -3, 4] }); snapCamera(); refs.terrain.mesh.visible = false; const T0 = refs.terrain; refs.terrain = null;
  await title(3); await toMarker(0, 0.5, '走到水中央'); refs.terrain = T0; T0.mesh.visible = true;
  const spray = onUpdate(dt => { const f = T0.u.uRise.value * 48; if (f <= 0 || f > 40) return; for (let i = 0; i < 9; i++) { const a = R() * 6.28, q = f - R() * 5, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > 7 || z < -15 || x > 15 || Math.abs(x - rig.x) > 14) continue; P().emit({ x, y: 0.1 + R(), z, vx: (R() - 0.5) * 2, vy: 2 + R() * 3, vz: R() * 1.5, g: 8, life: 1, size: 0.07 + R() * 0.07, color: R() < 0.7 ? '#eafcff' : '#a07a52', bright: 0.95, solid: 0.7 }); } });
  await say(9, { hold: 1.6, hooks: {
    1: () => { play('splash'); for (let i = 0; i < 8; i++) ripple(Math.cos(i) * 3, Math.sin(i) * 2, 1.4); bg(tween(2, t => rig.shake = t * 0.6)); },
    2: () => { play('rumble'); setMood('land'); rig.shake = 1; bg(camTo({ pitch: 14, up: 1.4 }, 4)); bg(tween(5.5, t => { T0.u.uRise.value = t; w.u.rise.value = smooth(0.2, 1, t); }, t => t * (0.55 + 0.45 * t)).then(() => { T0.u.uRise.value = 1; spray(); })); bg(wait(3).then(() => tween(3, t => rig.shake = 1 - t))); },
  } });
  await until(() => T0.u.uRise.value >= 1); rig.shake = 0; me.bounds = [-13, 14.2, -4.4, 5.6];
  const earth = glyph('地', -7, 1.6, -4.6, { size: 0.32, color: '#e0a060', glow: 0.75, seed: 8, from: 'ground' }), sea = glyph('海', 17.4, 0.9, -1.4, { size: 0.32, color: '#0d6fd6', glow: 0.5, seed: 9, from: 'ground' });
  await toMarker(-7, 0.2, '踏上旱地'); bg(earth.form()); play('rumble'); await say(10, { to: 0, hold: 0.8, keep: true });
  await toMarker(13, 2.2, '再走到水的聚處'); bg(camTo({ shiftX: 2.2 }, 1.5)); bg(sea.form()); play('splash'); await say(10, { from: 1, hold: 1.6 }); bg(camTo({ shiftX: 0 }, 1.5)); bg(earth.fade()); bg(sea.fade());
  // 腳蹤所到，青草發生
  makeFlora(1300, { x0: -22, x1: 15, z0: -9, z1: 6.4, minH: 0.45 });
  const trees = plant([[-11, -5.6, 'fig'], [-5, -6.4, 'apple'], [-1.2, -4.9, 'palm', 0.9], [3.2, -6.2, 'olive'], [7.6, -5.4, 'pomegranate'], [11.4, -4.6, 'palm'], [-15, -3.4, 'orange'], [-9, 5.8, 'bush:2'], [5.4, 5.4, 'bush:1'], [-3.6, -3.6, 'bush:3'], [9.6, -3.4, 'bush:4'], [-18, -7, 'apple'], [0.8, -9, 'fig'], [6, -9.4, 'orange']], true);
  let spread = 0; const pts = []; const grown = () => { let s = 0, c = 0; for (let x = -11; x <= 12; x += 1) for (let z = -4; z <= 4; z += 1) { c++; s += T0.greenAt(x, z) > 0.45 ? 1 : 0; } return s / c; };
  onUpdate(dt => { if (spread === 0) return; const p = me.p; if (spread === 1) { T0.paint(p.x, p.z, 2.3, dt * 2.6); if (me.moving && R() < dt * 5) pts.push([p.x + (R() - 0.5) * 4, p.z + (R() - 0.5) * 3]); if (pts.length && R() < 0.5) { const q = pts[R() * pts.length | 0]; T0.paint(q[0] + (R() - 0.5) * 3.4, q[1] + (R() - 0.5) * 3, 1.8, 0.16); } }
    if (R() < dt * 12) P().emit({ x: p.x + (R() - 0.5) * 2.4, y: p.y + 0.1, z: p.z + (R() - 0.5) * 1.6, vy: 0.8 + R(), life: 1.2, size: 0.06, color: '#c8f58a', bright: 1.1, sw: 0.6 }); for (const t of trees) if (!t.mesh.visible && T0.greenAt(t.p.x, clamp(t.p.z, -15, 9)) > 0.5) bg(t.grow()); });
  await say(11, { hold: 1.4, hooks: { 1: () => { play('rise'); spread = 1; bg(tween(1.6, t => T0.paint(me.p.x, me.p.z, 1 + t * 2.4, 0.08))); } } });
  goal('在地上行走，青草會跟著發生　0%'); let last = 0; await until(() => { const v = grown(); if (G.time - last > 0.4) { last = G.time; goal(`在地上行走，青草會跟著發生　${Math.min(99, Math.round(v / 0.42 * 100))}%`); } return v > 0.42; }); goal('');
  await say(12, { hold: 2, hooks: { 0: () => { play('light'); const c = { x: me.p.x, z: me.p.z }; let q = 0; bg(tween(4.5, t => { const r = t * 34; for (let i = 0; i < 26; i++) { q += 2.4; T0.paint(c.x + Math.cos(q) * r * R(), c.z + Math.sin(q) * r * R() * 0.6, 3.4, 0.5); } }).then(() => { T0.mask.fill(255); T0.mtex.needsUpdate = true; })); }, 3: () => trees.forEach((t, i) => bg(wait(i * 0.16).then(() => t.grow()))), 5: () => { play('chime'); trees.forEach(t => t.p.z < -3 && P().burst(10, (i, r) => ({ x: t.p.x + (r() - 0.5) * 3, y: t.p.y + 2.4 + r() * 2, z: t.p.z + 0.3, vy: 0.3, life: 1.6, size: 0.07, color: '#ffd27a', bright: 1.6 }))); } } });
  await eveningMorning(13, 0);
}

// ═════════ 第四日　日月星 ═════════
const shoreH = (x, z) => { const s = z + 3.7 + Math.sin(x * 0.4) * 0.8; if (s < 0) return -2; return 0.25 + smooth(0.5, 2.4, s) * 0.5 + (vnoise(x * 0.27 + 9, z * 0.3) > 0.7 && s > 3 ? 0.25 : 0) + smooth(12, 20, Math.abs(x)) * 1.5; };
async function day4() {
  const V = view.portrait, EL = V ? 0.18 : 0.17; begin(DIM, { pitch: V ? 5.5 : 6, up: V ? -0.5 : 1.9, half: 4.9 }); setMood('night'); const tr = makeTerrain({ h: shoreH, green: 1, z0: -7, d: 22 }); makeWater({ heightTex: tr.htex, hBox: tr.hBox }); const cs = skyline(6, true, 0.75); makeFlora(850, { x0: -20, x1: 20, z0: -3, z1: 9, minH: 0.45, flowers: 0.35, crop: 0.04, s: 0.72 });
  plant([[-12.5, -1.6, 'olive'], [-15.6, 0.6, 'fig'], [12.6, -1.4, 'palm'], [15.4, 0.4, 'apple'], [-9.4, -2, 'bush:1'], [8.6, -2, 'bush:2'], [-13.5, 5.2, 'bush:3'], [13.6, 5.4, 'bush:5'], [3.4, -2.2, 'rock:2']]);
  spawn(-4, 1, { bounds: [-11.4, 11.4, -2.2, 4.4] }); snapCamera(); await title(4);
  await toMarker(0, 0.6, '走到水邊，抬頭看'); face('up'); const u = refs.sky.u;
  await say(14, { hold: 0.6, hooks: { 0: () => bg(tweenEnv({ ...NIGHT, stars: 0, hemiI: 0.7, keyI: 0.6 }, 3)), 1: () => bg(camTo({ up: V ? -0.2 : 2.1, pitch: 5 }, 3)) } }); await say(15, { hold: 0.8 });
  Object.assign(sky, { sa: 0, se: 0.12, ma: 0, me: 0.12 });
  await say(16, { hold: 2, hooks: {
    0: () => { play('light'); bg(sunTo(-0.13, EL * 0.8, 2.2, 1)); bg(moonTo(0.13, EL * 0.8, 2.2, 1)); bg(tweenEnv({ rays: 0.3 }, 2)); },
    1: () => { bg(tweenEnv({ ...BLUE, rays: 0.1, dof: 0.35, stars: 0 }, 1.8)); bg(sunTo(-0.08, EL, 1.8, 1)); bg(moonTo(0.5, -0.1, 1.6, 0)); },
    2: () => { bg(tweenEnv({ ...NIGHT, stars: 0 }, 1.8)); bg(sunTo(-0.6, -0.12, 1.6, 0)); bg(wait(0.3).then(() => { sky.ma = 0.35; sky.me = -0.05; return moonTo(0.08, EL, 1.7, 1); })); },
    3: () => { for (let i = 0; i < 14; i++) bg(wait(i * 0.13).then(() => play('star'))); bg(tween(2.6, t => env.stars = t)); P().burst(260, (i, r) => ({ x: me.p.x + (r() - 0.5) * 3, y: me.p.y + 0.5 + r() * 2, z: me.p.z - r(), vx: (r() - 0.5) * 16, vy: 5 + r() * 11, vz: -r() * 12, drag: 0.7, life: 1.6 + r() * 1.6, size: 0.06 + r() * 0.05, color: r() < 0.6 ? '#dbe8ff' : '#ffe6b0', bright: 1.9 })); },
  } });
  // 腳步推動晝夜：往左是白晝，往右是黑夜
  const keys = Object.keys(BLUE), seq = [[0, { ...BLUE, dof: 0.35, stars: 0 }], [0.42, { ...BLUE, ...DAWN, keyX: -9, stars: 0 }], [0.6, { ...BLUE, ...DUSK, stars: 0.25 }], [1, NIGHT]].map(([k, e]) => [k, Object.fromEntries(keys.map(q => [q, env[q].isColor ? new T.Color(e[q]) : e[q]]))]);
  const mix = k => { let i = 0; while (i < 2 && k > seq[i + 1][0]) i++; const t = clamp((k - seq[i][0]) / (seq[i + 1][0] - seq[i][0])), a = seq[i][1], b = seq[i + 1][1]; for (const q of keys) env[q].isColor ? env[q].lerpColors(a[q], b[q], t) : env[q] = lerp(a[q], b[q], t); };
  const cyc = { k: 1, on: true }; onUpdate(dt => { if (!cyc.on) return; const to = clamp((me.p.x + 6.4) / 12.8); cyc.k = lerp(cyc.k, to, 1 - Math.exp(-1.6 * dt)); const k = cyc.k; mix(k); sky.sa = lerp(0.02, -0.5, smooth(0, 0.62, k)); sky.se = lerp(EL, -0.1, smooth(0, 0.66, k)); sky.ma = lerp(0.55, 0.02, smooth(0.4, 1, k)); sky.me = lerp(-0.12, EL, smooth(0.42, 1, k)); u.sunOn.value = 1 - smooth(0.6, 0.7, k); u.moonOn.value = smooth(0.4, 0.5, k); cs.forEach(c => c.k = lerp(1, 0.35, k)); });
  await toMarker(-8, 0.8, '往左走，走進白晝'); await wait(1.2); await say(17, { hold: 1.2 });
  await toMarker(8, 0.8, '往右走，走進黑夜', { color: '#b9ccff' }); await wait(1.2); await say(18, { hold: 1.8 });
  cyc.on = false; await eveningMorning(19, 0, 1);
}

// ═════════ 第五日　魚與鳥 ═════════
const sandH = (x, z) => { const s = Math.min(z + 2.8 + Math.sin(x * 0.33) * 0.7, 5.6 + Math.sin(x * 0.27 + 2) * 0.7 - z); if (s < 0) return -2; return 0.25 + (s > 1.6 && vnoise(x * 0.22, z * 0.3) > 0.42 ? 0.25 : 0) + (s > 2.4 && Math.abs(x) > 10 ? 0.25 : 0); };
async function day5() {
  begin({ ...BLUE, rays: 0.12, refl: 0.62 }, { pitch: 7, up: 1.9, half: 4.8 }); refs.sky.u.sunOn.value = 1; Object.assign(sky, { sa: -0.12, se: view.portrait ? 0.18 : 0.2 }); setMood('sea'); const tr = makeTerrain({ h: sandH, green: 1, z0: -5, d: 13, sandTo: 0.6 }); makeWater({ heightTex: tr.htex, hBox: tr.hBox }); skyline(7, true);
  makeFlora(260, { x0: -20, x1: 24, z0: -1, z1: 4, minH: 0.7, flowers: 0.1, crop: 0 }); plant([[-11.6, 0.4, 'palm'], [-13.4, 2, 'palm', 0.9], [6.4, -1.4, 'rock:3'], [17, 0.6, 'palm'], [19, 2, 'palm', 0.85], [-6.2, 4.6, 'rock:5'], [12.6, 4.4, 'rock:1']]);
  spawn(-7, 1.2, { bounds: [-9.6, 15.6, -1.6, 4.2] }); snapCamera(); await title(5);
  await toMarker(-2, 0.8, '沿著沙洲走');
  await say(20, { hold: 1.6, hooks: { 1: () => { play('rise'); fishes(8); P().burst(200, (i, r) => ({ x: rig.x + (r() - 0.5) * 22, y: 0.05, z: -4 - r() * 9, vy: 0.8 + r() * 2, life: 2.4, size: 0.07, color: '#bff4ff', bright: 1.6 })); }, 3: () => { flock('dove', 6, { y: 5 }); flock('bluebird', 4, { y: 4, dir: -1, z: -6, s: 0.8 }); for (let i = 0; i < 5; i++) bg(wait(i * 0.5).then(() => play('bird'))); } } });
  const tu = new Actor('beast:turtle', 4.6, 1.8, { birth: 0.001, fps: 3 }), st = new Actor('sky:stork', 9, -0.6, { birth: 0.001, fps: 2, anim: true, flip: true }), jl = [0, 1, 2].map(i => new Actor('sea:jelly', 6 + i * 1.6, -4.6 - i * 0.8, { y: -0.5, anim: true, fps: 4, birth: 0.001, shadow: false }));
  [tu, st, ...jl].forEach(a => bg(a.birth(1.5))); onUpdate(dt => { tu.anim = true; tu.p.x -= dt * 0.16; if (tu.p.x < 1) tu.p.x = 1; else tu.flip = true; tu.p.y = groundAt(tu.p.x, tu.p.z); [tu, st, ...jl].forEach(a => a.frame(dt)); jl.forEach((j, i) => { j.p.y = -0.7 + Math.sin(G.time * 0.9 + i) * 0.35; }); if (R() < dt * 0.35) play('bird'); });
  const seen = new Set(), tags = [[tu, '海龜', 1.4], [st, '鸛鳥', 2.5]].map(([a, n, h]) => { const t = tag(n, v => v.set(a.p.x, a.p.y + h, a.p.z)); onUpdate(() => { t.on = near(a.p.x, a.p.z, 1.9); if (t.on && !seen.has(n)) { seen.add(n); play('chime'); } t.upd(); }); return t; });
  await toMarker(12, 1, '往前走，看看海裡和天上的活物');
  const wh = new Actor('sea:whale', 0, -12, { y: -9, scale: 1.05, fps: 4, shadow: false }); wh.mesh.visible = false; bg(camTo({ dist: 21, up: 2.1, pitch: 6 }, 2));
  await say(21, { hold: 2, hooks: { 0: () => bg(wait(0.3).then(() => breach(wh, rig.x))), 4: () => { flock('eagle', 3, { y: 7, s: 1.3, sp: 1.8 }); play('bird'); } } });
  await say(22, { hold: 2, hooks: { 0: () => { play('chime'); bg(tweenEnv({ rays: 0.35, bloom: 0.6 }, 1.5)); }, 1: () => { fishes(12); play('rise'); }, 2: () => bg(breach(wh, rig.x + 1, -14, -1)), 3: () => { flock('dove', 9, { y: 4 }); flock('bluebird', 7, { y: 6, dir: -1 }); flock('dove', 5, { y: 7, dir: -1, z: -14 }); for (let i = 0; i < 8; i++) bg(wait(i * 0.25).then(() => play('bird'))); } } });
  await eveningMorning(23, 0, 1);
}

// ═════════ 第六日　走獸與人 ═════════
async function day6() {
  begin({ ...BLUE, rays: 0.12, deep: '#2277a8' }, { pitch: 11, up: 1.9, half: 4.9 }); refs.sky.u.sunOn.value = 1; Object.assign(sky, { sa: -0.12, se: view.portrait ? 0.18 : 0.19 }); setMood('life');
  const tr = makeTerrain({ x0: -22, w: 66, z0: -12, d: 24, h: meadowH, green: 1 }); makeWater({ heightTex: tr.htex, hBox: tr.hBox }); skyline(7, true); makeFlora(1150, { x0: -18, x1: 38, z0: -8, z1: 7, minH: 0.45, flowers: 0.38, crop: 0.05, s: 0.74 });
  plant([[-13, -4, 'fig'], [-10, -6.4, 'palm'], [-4.6, -6, 'apple'], [2, -6.8, 'olive'], [7.4, -6, 'orange'], [13, -5.6, 'pomegranate'], [17.6, -4.6, 'fig'], [25.4, -4.2, 'apple'], [29, -2.4, 'palm'], [32, -4, 'orange'], [-7, 5.8, 'bush:1'], [4, 6, 'bush:2'], [15, 6, 'bush:5'], [-15.6, 0, 'orange'], [10.4, -3.8, 'bush:4'], [27, 5.8, 'bush:3']]);
  spawn(-9, 1, { bounds: [-12.6, 25, -4, 4.6] }); snapCamera(); flock('dove', 4, { y: 5.5 }); await title(6);
  await toMarker(-4, 0.8, '走進草原');
  const mk = (n, x, z, o = {}) => { const a = new Actor('beast:' + n, x, z, { birth: 0.001, ...o }); a.mesh.visible = false; return a; };
  const cattle = [mk('ox', -7.6, -1.8), mk('sheep', -1.6, -1.6), mk('sheep', -0.4, -0.4, { scale: 0.85 }), mk('donkey', -5, 3, {}), mk('sheep', -6.2, -3.4, { scale: 0.9 })], bugs = [mk('beetle', 4.4, 1.6, { fps: 10 }), mk('snail', 5.8, 2.6, { fps: 3 }), mk('beetle', 6.6, 0.4, { fps: 10 }), ...[0, 1, 2, 3].map(i => mk('butterfly', 3.6 + i * 1.1, -0.6 + (i % 2) * 1.8, { fps: 10, shadow: false }))], wild = [mk('lion', 12, 0.4), mk('deer', 14.4, -2.4), mk('elephant', 10.6, -3.4), mk('fox', 9.6, 2.8), mk('rabbit', 14.8, 2.4, { fps: 7 }), mk('deer', 16, -3.4, { scale: 0.86 }), mk('rabbit', 16, 3.2, { fps: 7, scale: 0.9 })];
  const come = l => l.forEach((a, i) => bg(wait(i * 0.18).then(() => { a.mesh.visible = true; play('pop'); P().burst(24, (k, r) => ({ x: a.p.x + (r() - 0.5) * a.w, y: a.p.y + 0.1, z: a.p.z + 0.1, vy: 1 + r() * 2.4, vx: (r() - 0.5), life: 1.3, size: 0.07, color: r() < 0.5 ? '#ffd98a' : '#b98a58', bright: 1.3 })); return a.birth(1.6); })));
  bugs.slice(3).forEach((b, i) => { const h = { x: b.p.x, z: b.p.z }; onUpdate(dt => { b.anim = true; b.frame(dt); b.p.set(h.x + Math.sin(G.time * 0.6 + i * 2) * 1.6, groundAt(h.x, h.z) + 1 + Math.sin(G.time * 2.1 + i) * 0.4, h.z + Math.cos(G.time * 0.5 + i) * 0.8); }); });
  [...cattle, ...bugs.slice(0, 3)].forEach(a => wander(a, a.name.includes('beetle') || a.name.includes('snail') ? 0.9 : 1.6, a.name.includes('snail') ? 0.12 : 0.6)); wild.forEach(a => wander(a, 1.8, 0.9));
  await say(24, { hold: 1.6, hooks: { 1: () => { play('rumble'); rig.shake = 0.3; bg(tween(2, t => rig.shake = 0.3 * (1 - t))); }, 3: () => come(cattle), 4: () => come(bugs), 5: () => { come(wild); play('rise'); } } });
  // 三類活物都走近看一看
  const G3 = [['牲畜', cattle], ['昆蟲', bugs], ['野獸', wild]], names = { ox: '牛', sheep: '羊', donkey: '驢', beetle: '甲蟲', snail: '蝸牛', butterfly: '蝴蝶', lion: '獅子', deer: '鹿', elephant: '象', fox: '狐狸', rabbit: '兔子' }, met = new Set();
  const txt = () => goal('走近各樣活物　' + G3.map(([n]) => `${n}${met.has(n) ? '✓' : ''}`).join('　'));
  const items = G3.flatMap(([n, l]) => l.map(a => ({ n, a, t: tag(names[a.name.slice(6)], v => v.set(a.p.x, a.p.y + a.h + 0.25, a.p.z)) })));
  onUpdate(dt => { // 只替最近的那一隻掛名牌；第一次相遇會跳一下
    let best, bd = 9; for (const q of items) { const d = Math.hypot(q.a.p.x - me.p.x, q.a.p.z - me.p.z) - (q.a.w > 3 ? 0.9 : 0); if (d < bd && d < 1.7 && q.a.u.uBirth.value >= 1) { bd = d; best = q; } }
    for (const q of items) { const { a, n } = q; q.t.on = q === best && !S.showing; if (q === best && !a.met) { a.met = true; a.jt = 0; play('chime'); if (!met.has(n)) { met.add(n); if (met.size < 3) txt(); } } if (a.jt !== undefined && a.jt < 0.5) { a.jt += dt; a.mesh.position.y += Math.sin(a.jt / 0.5 * Math.PI) * 0.06; } q.t.upd(); } });
  txt(); const pt = onUpdate(() => { const g = G3.find(([n]) => !met.has(n)); if (g) { const a = g[1][0]; pointer({ x: a.p.x, y: a.p.y, z: a.p.z }); } }); await until(() => met.size === 3); pt(); pointer(null); goal(''); await wait(0.8); await say(25, { hold: 1.6 });
  // 造人
  await toMarker(17.4, 1.6, '走向山丘上的光'); bg(camTo({ shiftX: 2.7, pitch: 8, up: 0.9, half: 3.7, dist: 14 }, 2.5)); face('side'); const hx = 21.4, hz = -0.6;
  await say(26, { hold: 1, hooks: { 0: () => bg(tweenEnv({ sat: 0.85, keyI: 1.7, hemiI: 1.1, rays: 0.2, bloom: 0.5 }, 3)) } });
  const b = beam(hx, hz, { h: 13, w: 4.4, k: 0.34 }); const ad = new Actor('human:adam', hx - 0.8, hz, { birth: 0.001, edge: '#fff2c0', fps: 2.4 }), ev = new Actor('human:eve', hx + 0.8, hz, { birth: 0.001, edge: '#fff2c0', fps: 2.4 }); ad.mesh.visible = ev.mesh.visible = false; const lampOn = { k: 0 };
  onUpdate(dt => { [ad, ev].forEach(q => { q.anim = q.walk || Math.sin(G.time * 0.8) > 0; q.frame(dt); q.p.y = lerp(q.p.y, groundAt(q.p.x, q.p.z), 1 - Math.exp(-10 * dt)); }); lampA.position.set(ad.p.x + 0.8, ad.p.y + 2, ad.p.z + 1); lampA.color.set('#ffe2a0'); lampA.distance = 9; lampA.intensity = 3.2 * lampOn.k; });
  await say(27, { hold: 2.6, hooks: {
    0: () => { play('light'); bg(b.show(2)); bg(tween(2, t => lampOn.k = t)); const e = { x: hx, y: groundAt(hx, hz) + 1, z: hz }; P().burst(240, (i, r) => { const a = r() * 6.28, d = 3 + r() * 6; return { x: hx + Math.cos(a) * d, y: 0.5 + r() * 5, z: hz + Math.sin(a) * d * 0.5, to: { x: e.x + (r() < 0.5 ? -0.8 : 0.8), y: e.y - 0.8 + r() * 1.6, z: e.z }, life: 2.2 + r() * 2, size: 0.045 + r() * 0.04, color: r() < 0.6 ? '#ffd98a' : '#d89a68', bright: 0.8 }; }); },
    1: () => { ad.mesh.visible = true; bg(ad.birth(3)); }, 2: () => { ev.mesh.visible = true; bg(ev.birth(3)); play('chime'); } } });
  bg(tweenEnv({ ...BLUE, rays: 0.1 }, 3)); bg(b.hide(3)); bg(camTo({ half: 5.2, dist: 18, up: 1.4, shiftX: 3.4 }, 4)); bg(tween(3, t => lampOn.k = 1 - t * 0.7));
  const all = [...cattle, ...wild];
  await say(28, { hold: 1.8, hooks: { 2: () => { play('rise'); let bi = 0, si = 0; all.forEach(a => { const big = a.w > 2; a.goto = big ? { x: hx - 5.8 + bi++ * 2.1, z: -3.7 + (bi % 2) * 0.7 } : { x: hx + [-1.9, 3.2, 1.4, 4.6, 2.4, -0.6, 5.6][si % 7], z: [3.4, 1.6, 2.6, 0.4, 3.6, 2.2, 2.4][si++ % 7] }; if (a.p.x < hx - 13) a.p.x = hx - 11 - R() * 2; }); }, 4: () => { fishes2(hx); }, 5: () => { flock('dove', 7, { y: 5 }); flock('bluebird', 5, { y: 4.4, dir: -1 }); play('bird'); } } });
  await say(29, { hold: 1.2, hooks: { 3: () => { play('chime'); P().burst(150, (i, r) => ({ x: rig.x + (r() - 0.5) * 16, y: 0.9 + r() * 0.4, z: -4 + r() * 8, vy: 0.6 + r(), life: 2, size: 0.07, color: '#d9f28a', bright: 1.4 })); }, 4: () => P().burst(120, (i, r) => ({ x: [17.6, 25.4, 29, 13][i % 4] + (r() - 0.5) * 3.4, y: 3 + r() * 3, z: -4, vy: -0.2, g: 0.6, life: 2.4, size: 0.1, color: ['#ff8a5c', '#ffcf5a', '#c78ad8'][i % 3], bright: 1.5 })), 5: () => { const f = [0, 1].map(i => new Actor('fruit', hx - 0.35 + i * 0.75, hz + 0.1, { y: groundAt(hx, hz) + 3.4, shadow: false, scale: 0.8 })); bg(tween(1.2, t => f.forEach(q => q.p.y = groundAt(hx, hz) + 3.4 - t * 2.85))); bg(wait(4).then(() => f.forEach(q => q.remove()))); } } });
  await say(30, { hold: 1.4, hooks: { 4: () => { all.forEach(a => { a.eat = 1; }); P().burst(90, (i, r) => { const a = all[i % all.length]; return { x: a.p.x + (a.flip ? -1 : 1) * a.w * 0.45, y: a.p.y + 0.2, z: a.p.z + 0.1, vy: 0.8 + r(), g: 2, life: 1.2, size: 0.07, color: '#a6d160', bright: 1 }; }); } } });
  // 甚好：鏡頭拉遠，看見這六日
  bg(camTo({ dist: 32, half: 8, pitch: 10, up: 4.2, shiftX: 1.5 }, 7)); bg(tweenEnv({ rays: 0.15, sat: 1.1 }, 4)); setMood('light');
  await say(31, { to: 1, hold: 4, keep: true, hooks: { 1: () => { play('light'); P().burst(300, (i, r) => ({ x: rig.x + (r() - 0.5) * 34, y: r() * 6, z: -8 + r() * 14, vy: 0.5 + r() * 0.8, life: 3 + r() * 3, size: 0.09, color: '#ffeab0', bright: 1.5, sw: 0.5 })); } } });
  await eveningMorning(31, 2, 1);
}
function fishes2() { for (let i = 0; i < 6; i++) bg(wait(i * 0.4).then(() => { splash(rig.x + (R() - 0.5) * 12, -11, 14, 1.4); play('splash'); })); }

export const SCENES = [day1, day2, day3, day4, day5, day6];
