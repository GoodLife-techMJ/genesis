// 創世記第三章：六幕。蛇 → 果子 → 你在哪裡 → 塵土 → 夏娃 → 出園子。基調含蓄：用光、風、顏色說話
import { G, env, tweenEnv, tween, wait, until, bg, onUpdate, rig, clamp, lerp, smooth, snapCamera, lampA, lampB, view } from './engine.js';
import { T } from './engine.js';
import { refs, makeWater, makeTerrain, makeFlora, Actor, beam, word, groundAt } from './world.js';
import { S, say, goal, tag, pointer } from './story.js';
import { spawn, me, input, face } from './hero.js';
import { play, setMood } from './audio.js';
import { R, P, BLUE, DUSK, NIGHT, NIGHTFALL, DAWN, near, fade, toMarker, sky, sunTo, moonTo, begin, camTo, title, vnoise, skyline, plant, flock, wander, Person, petals } from './stagecraft.js';
import { garden, EDEN, HAZE, flies, sunOn } from './ch02.js';

export const EVENING = { ...EDEN, ...DUSK, top: '#2c2a5a', mid: '#8a5a86', bot: '#f0a47c', fog: '#b57c90', hemiI: 0.95, keyI: 1.3, rays: 0, sat: 0.95 };
export const wind = (n, w = 16) => P().burst(n, (i, r) => ({ x: rig.x - w * 0.7 + r() * w, y: 1 + r() * 5, z: -4 + r() * 7, vx: 2.4 + r() * 2.4, vy: -0.3 - r() * 0.5, life: 3.4 + r() * 2, size: 0.06 + r() * 0.04, color: ['#8cba55', '#c8a24a', '#b5673a', '#5a8f39'][i % 4], bright: 0.85, solid: 0.9, sw: 1.4, floor: 0.4 }));
export const talk = (text, getPos) => { const t = tag(text, getPos); onUpdate(() => t.upd()); return t; }; // 誰在說話
export const above = (p, h = 2.25) => v => v.set(p.x, p.y + h, p.z);

// ═════════ 一　蛇 ═════════
async function serpent() {
  const g = garden(); flies(4, 4); flock('dove', 3, { y: 5 }); const eve = new Person('eve', 3.4, 0.2, { sp: 2.6 }), adam = new Person('adam', 23.6, 1); adam.face('side', true); spawn(1, 1.3, { bounds: [-4, 22, -2.8, 4.4], dir: 'side' }); snapCamera(); await title(1);
  // 女人往園子當中走；草叢裡有甚麼跟著
  const cr = new Actor('snake:crawl', 7.6, -1.9, { anim: true, fps: 9, birth: 0.001 }); bg(cr.birth(1.2)); cr.on = true;
  onUpdate(dt => { if (!cr.on) return; cr.frame(dt); const tx = Math.min(18.4, me.p.x + 5.4), d = tx - cr.p.x; cr.anim = d > 0.1; if (d > 0.1) { cr.p.x += Math.min(d, 3 * dt); if (R() < dt * 16) P().emit({ x: cr.p.x + (R() - 0.5) * 2, y: cr.p.y + 0.2, z: cr.p.z + 0.2, vy: 0.9, g: 2, life: 0.8, size: 0.05, color: '#a6d160', bright: 0.9, solid: 0.7 }); } cr.p.y = groundAt(cr.p.x, cr.p.z) - 0.1; });
  eve.lead(17.4, 0, 3.6); goal('陪女人走到園子當中'); const pt = onUpdate(() => pointer({ x: eve.p.x - 1.2, y: 0, z: 1.3 })); await until(() => eve.p.x > 17.2 && near(17.4, 0, 3)); pt(); pointer(null); goal(''); eve.rest = ['side', false]; await wait(0.6);
  bg(camTo({ half: 4.6, dist: 16.5, shiftX: 2.4, up: 1.9 }, 3)); setMood('void'); g.glow.l = 0.4; bg(tween(3, t => g.glow.k = 1 + t * 1.5)); let sn;
  const tk = { snake: null, eve: talk('女人', above(eve.p)) }; const turn = who => () => { tk.eve.on = who === 'eve'; if (tk.snake) tk.snake.on = who === 'snake'; };
  await say(1, { hold: 0.8, hooks: {
    1: () => { cr.on = false; bg(tween(0.8, t => cr.u.uBirth.value = Math.max(0.001, 1 - t)).then(() => cr.remove())); play('breath'); sn = new Actor('snake:wrap', 19.6, -4.05, { y: 0.9, scale: 0.92, birth: 0.001, anim: true, fps: 2.4, edge: '#7cffb0' }); onUpdate(dt => sn.frame(dt)); bg(sn.birth(2.4)); tk.snake = talk('蛇', above({ x: 18.6, y: 3.2, z: -4 }, 2)); },
    3: () => bg(tweenEnv({ sat: 0.92, keyI: 2.3, key: '#ffe0b0', vig: 0.55 }, 3)), 4: turn('snake') } });
  await say(2, { hold: 0.6, hooks: { 0: turn('eve') } }); await say(3, { hold: 0.9, hooks: { 1: () => { play('star'); P().burst(40, (i, r) => ({ x: 19.6 + (r() - 0.5) * 5, y: 3 + r() * 3, z: -4, vy: 0.1, life: 2, size: 0.07, color: '#ff8a8a', bright: 1.1 })); } } });
  await say(4, { hold: 0.8, hooks: { 0: () => { turn('snake')(); play('low'); } } });
  await say(5, { hold: 1.8, hooks: { 2: () => { play('star'); P().burst(70, (i, r) => ({ x: 19.6 + (r() - 0.5) * 6, y: 2.6 + r() * 3.6, z: -3.9, vy: 0.2, life: 2.6, size: 0.08, color: '#ffb0c8', bright: 1.3 })); }, 4: () => bg(tween(2, t => g.glow.k = 2.5 + t * 2)) } });
  turn('')(); await fade(1, 1.3, '#2a2036');
}

// ═════════ 二　果子 ═════════
async function fruit() {
  const g = garden(true, { ...EDEN, sat: 0.96, keyI: 2.5, key: '#ffe4b4' }); setMood('void'); g.glow.k = 3; g.glow.l = 0.4; const eve = new Person('eve', 18.3, -1.2), adam = new Person('adam', 16.4, -0.2); eve.face('up'); adam.face('side');
  const sn = new Actor('snake:wrap', 19.6, -4.05, { y: 0.9, scale: 0.92, anim: true, fps: 2.4 }); onUpdate(dt => sn.frame(dt)); spawn(12.4, 1.6, { bounds: [9, 24.4, -2.4, 4.4], dir: 'side' }); snapCamera(); await title(2);
  await toMarker(14.6, 1.6, '走近他們', { color: '#e8c8ff' }); face('side'); bg(camTo({ half: 4.4, dist: 16, shiftX: 3.4, up: 1.9 }, 4));
  const lure = c => { play('star'); P().burst(34, (i, r) => ({ x: 19 + (r() - 0.5) * 5, y: 2.8 + r() * 3, z: -3.9, vy: 0.1, life: 2.2, size: 0.07, color: c, bright: 1.2 })); }; let f1, f2; const hold = (f, p, dx) => onUpdate(() => f.p.set(p.x + dx, p.y + 0.95, p.z + 0.06));
  await say(6, { hold: 2.6, hooks: {
    1: () => lure('#ffb07a'), 2: () => lure('#ff9ab0'), 3: () => lure('#ffd98a'), 4: () => lure('#d8b4ff'),
    5: () => { f1 = new Actor('fruit', 18.7, -3.9, { y: 3.6, shadow: false, scale: 0.75 }); bg(tween(1.3, t => f1.p.set(18.7, 3.6 - t * (2.6 - eve.p.y), lerp(-3.9, eve.p.z + 0.06, t))).then(() => { f1.off = hold(f1, eve.p, 0.4); eve.face('down'); })); },
    6: () => { play('heart'); setMood(null); bg(wait(0.6).then(() => { f1.off?.(); f1.remove(); })); },
    7: () => { eve.face('side', true); bg(eve.go(17.3, -0.5)); f2 = new Actor('fruit', eve.p.x - 0.4, eve.p.z, { y: eve.p.y + 0.95, shadow: false, scale: 0.75 }); bg(tween(1.5, t => f2.p.set(lerp(eve.p.x - 0.4, adam.p.x + 0.4, t), adam.p.y + 0.95, adam.p.z + 0.08)).then(() => f2.off = hold(f2, adam.p, 0.4))); },
    8: () => { play('heart'); bg(wait(1).then(() => { f2.off?.(); f2.remove(); })); bg(wait(1.6).then(() => { play('low'); wind(90); return tweenEnv({ ...EDEN, top: '#4d5f86', mid: '#8f9cb0', bot: '#c4c0be', fog: '#a4a8b0', sat: 0.55, keyI: 1.3, hemiI: 1.05, key: '#d8d8ea', rays: 0, vig: 0.7 }, 3.4); })); g.sh.forEach(b => bg(b.hide(2))); bg(tween(3, t => { g.glow.l = 0.4 * (1 - t); g.glow.k = 3 * (1 - t); })); } } });
  // 光從他們身上離開
  const leave = p => P().burst(46, (i, r) => ({ x: p.x + (r() - 0.5) * 0.8, y: p.y + 0.3 + r() * 1.2, z: p.z + 0.1, vx: (r() - 0.5) * 0.7, vy: 0.7 + r() * 1.5, life: 2.6 + r() * 1.6, size: 0.04 + r() * 0.03, color: '#ffdf9c', bright: 0.85, sw: 0.5 }));
  await say(7, { to: 3, hold: 0.8, keep: true, hooks: { 1: () => play('chime'), 2: () => { leave(adam.p); leave(eve.p); bg(adam.wear('dim')); bg(eve.wear('dim')); play('breath'); }, 3: () => { bg(adam.go(15.2, -1.2).then(() => adam.face('side', true))); bg(eve.go(18.8, -1.4).then(() => eve.face('side'))); } } });
  bg(camTo({ shiftX: 1.6, half: 5 }, 3)); const lv = [[17.4, 1.9], [20.8, 0.4], [13, 0.8]].map(([x, z], i) => { const a = new Actor('figleaf', x, z, { shadow: false, birth: 0.001 }); bg(a.birth(1)); a.on = true; return a; }); let n = 0; const txt = () => goal(`撿起無花果樹的葉子　${n}／3`); txt();
  const off = onUpdate(dt => { let best; for (const a of lv) if (a.on) { a.p.y = groundAt(a.p.x, a.p.z) + 0.15 + Math.abs(Math.sin(G.time * 2)) * 0.12; if (!best) best = a; if (near(a.p.x, a.p.z, 1.1)) { a.on = false; n++; play('pop'); const to = n % 2 ? eve.p : adam.p, s = a.p.clone(); bg(tween(1, t => a.p.set(lerp(s.x, to.x, t), lerp(s.y, to.y + 0.8, t) + Math.sin(t * Math.PI) * 1.2, lerp(s.z, to.z, t))).then(() => a.remove())); txt(); } } pointer(best ? best.p : null); });
  await until(() => n >= 3); off(); pointer(null); goal(''); input.lock = true; me.auto = { x: 14.4, z: 1.9 }; bg(until(() => !me.auto).then(() => face('side'))); bg(camTo({ shiftX: 2.7, half: 4.7 }, 2)); bg(adam.go(16.2, -0.9).then(() => adam.face('down'))); bg(eve.go(18.4, -1).then(() => eve.face('down'))); await wait(1.8);
  await say(7, { from: 4, hold: 2.4, hooks: { 1: () => 0, 5: () => { play('rise'); bg(adam.wear('leaf', '#c8f58a')); bg(eve.wear('leaf', '#c8f58a')); wind(40); } } });
  input.lock = false; await fade(1, 1.4, '#1c1a30');
}

// ═════════ 三　你在哪裡 ═════════
async function where() {
  const g = garden(true, EVENING); refs.sky.u.sunOn.value = 0.62; Object.assign(sky, { sa: -0.12, se: 0.05 }); const lt = { k: 0 }; onUpdate(() => { lampB.position.set(17, 3.2, 2); lampB.color.set('#ffe0b8'); lampB.distance = 9; lampB.intensity = 9 * lt.k; }); g.sh.forEach(b => bg(b.hide(0.1))); g.glow.l = 0.5; g.glow.k = 0.2; setMood('night'); spawn(0.6, 1.2, { bounds: [-3, 22, -2.8, 4.4], dir: 'side' }); snapCamera();
  const adam = new Person('adam', 16.2, -5.6, { garb: 'leaf' }), eve = new Person('eve', 17.3, -5.8, { garb: 'leaf' }); const hide = plant([[16.7, -4.7, 'bush:4', 1.35], [4.8, -2.9, 'bush:6', 1.1], [10.4, -2.7, 'bush:9', 1.15]]);
  // 尋找他們的光：不畫形體，只有光和風
  const pr = { x: -5, k: 0 }, col = beam(-5, -2.6, { h: 13, w: 5, k: 0.3, color: '#ffe6b0' }); onUpdate(dt => { col.mesh.position.x = col.ring.position.x = pr.x; col.u.k.value = 0.3 * pr.k; col.ring.visible = false; lampA.position.set(pr.x, 2.6, -1.4); lampA.color.set('#ffdf9e'); lampA.distance = 13; lampA.intensity = 9 * pr.k; if (R() < dt * 16 * pr.k) P().emit({ x: pr.x + (R() - 0.5) * 4, y: 0.8 + R() * 4, z: -2.6 + (R() - 0.5) * 3, vx: 0.5, vy: 0.2, life: 2.6, size: 0.05, color: '#ffe9b0', bright: 1.1, sw: 0.4 }); if (R() < dt * 2.4) wind(2); });
  await title(3);
  await say(8, { hold: 1.4, hooks: { 0: () => { play('breath'); wind(80); }, 1: () => { play('chime'); bg(tween(3, t => { pr.k = t; pr.x = -5 + t * 3.4; })); }, 4: () => { play('step'); bg(tween(1.6, t => hide.forEach(h => h.mesh.rotation.z = Math.sin(t * 26) * 0.05 * (1 - t)))); } } });
  // 去樹叢裡找
  const lead = onUpdate(dt => pr.x += clamp(me.p.x - 3 - pr.x, 0, 2 * dt)); let found = 0; goal('他們藏起來了，去樹叢裡找找'); const spots = [{ b: hide[1], x: 4.8, z: -1.6 }, { b: hide[2], x: 10.4, z: -1.5 }, { b: hide[0], x: 16.4, z: -2.6 }];
  for (const [i, s] of spots.entries()) { const o = onUpdate(() => pointer({ x: s.x, y: 0, z: s.z })); await until(() => near(s.x, s.z, 1.35)); o(); pointer(null); play('step'); await tween(0.9, t => s.b.mesh.rotation.z = Math.sin(t * 30) * 0.07 * (1 - t), t => t);
    if (i === 0) { const r = new Actor('beast:rabbit', s.x + 0.3, s.z - 0.5, { fps: 9, anim: true }); play('pop'); onUpdate(dt => { r.frame(dt); r.p.x += 3 * dt; r.p.z += 0.5 * dt; r.p.y = groundAt(r.p.x, Math.min(4, r.p.z)) + Math.abs(Math.sin(G.time * 9)) * 0.25; if (r.p.x > s.x + 14) r.mesh.visible = false; }); goal('是一隻兔子'); }
    if (i === 1) { play('bird'); [0, 1, 2].forEach(j => { const d = new Actor('sky:dove', s.x + j * 0.4, s.z - 0.6, { y: 1, anim: true, fps: 11, shadow: false }); onUpdate(dt => { d.frame(dt); d.p.x += (1.4 + j * 0.5) * dt; d.p.y += 2.2 * dt; }); }); goal('是一群鴿子'); } await wait(i < 2 ? 1 : 0.2); if (i === 0) goal('再往前找找'); if (i === 1) goal('前面的樹叢裡，有聲音'); }
  goal(''); lead(); face('up'); input.lock = true; me.auto = { x: 14, z: 1.2 }; bg(until(() => !me.auto).then(() => face('side'))); bg(camTo({ half: 4.8, dist: 17, shiftX: 2.2, up: 2.2 }, 3)); bg(tween(4, t => pr.x = lerp(pr.x, 12.2, t * 0.2)));
  const q = word('你在哪裡', 16.2, 5.3, -3.2, { size: 0.17, color: '#ffcf7a', glow: 0.95, seed: 71 });
  await say(9, { hold: 3.6, hooks: { 0: () => { play('word'); bg(tween(2, t => pr.k = 1 + t * 0.6)); }, 2: () => { play('light'); bg(q.form(2.6)); bg(tweenEnv({ bloom: 0.55 }, 2)); } } });
  const out = async () => { bg(adam.go(15.9, -2.6).then(() => adam.go(16.2, 0.2)).then(() => adam.face('side', true))); await wait(0.5); await eve.go(18.6, -3); await eve.go(18, 0); eve.face('side', true); };
  const ta = talk('那人', above(adam.p)), te = talk('女人', above(eve.p)); const turn = w => { ta.on = w === 'a'; te.on = w === 'e'; };
  await say(10, { hold: 1, hooks: { 0: () => { turn('a'); bg(out()); bg(q.fade(2)); bg(tween(3, t => lt.k = t)); }, 3: () => play('heart') } });
  await say(11, { hold: 1, hooks: { 0: () => { turn(''); play('word'); bg(tween(1, t => pr.k = 1.6 - t * 0.3)); } } });
  await say(12, { hold: 1, hooks: { 0: () => turn('a'), 2: () => adam.face('side', false) } }); const cr = new Actor('snake:coil', 21.4, -1.2, { anim: true, fps: 2, birth: 0.001 }); onUpdate(dt => cr.frame(dt));
  await say(13, { hold: 2, hooks: { 0: () => { turn(''); play('word'); adam.face('side', true); }, 2: () => turn('e'), 3: () => { eve.face('side', false); bg(cr.birth(1.2)); bg(camTo({ shiftX: 3.6 }, 2)); } } });
  turn(''); input.lock = false; await fade(1, 1.4, '#1c1a30');
}

// ═════════ 四　塵土 ═════════
export const fieldH = (x, z) => 0.75 + (vnoise(x * 0.2 + 2, z * 0.24) > 0.64 ? 0.25 : 0) + smooth(-7, -16, z) * vnoise(x * 0.14 + 9, z * 0.16) * 3;
async function ground() {
  begin({ ...HAZE, top: '#6d6a86', mid: '#b09aa0', bot: '#e6c8a8', fog: '#c8aca0', sat: 0.9, keyI: 1.7, hemiI: 1.15 }, { pitch: 10, up: 1.9, half: 4.8 }); setMood('dust'); const tr = makeTerrain({ x0: -22, w: 62, z0: -30, d: 42, h: fieldH, green: 1 }); skyline(6, true, 0.6); makeFlora(1000, { x0: -14, x1: 30, z0: -8, z1: 7, minH: 0.45, flowers: 0.3, crop: 0, s: 0.72 });
  plant([[-7, -5, 'fig'], [-3, -6.6, 'olive'], [19, -6, 'rock:2'], [24, -5, 'rock:4']]); const adam = new Person('adam', 2.6, -0.3, { garb: 'leaf' }), eve = new Person('eve', 3.9, -0.7, { garb: 'leaf' }); adam.face('side'); eve.face('side');
  spawn(-2.4, 1.3, { bounds: [-6, 22, -2.8, 4.4], dir: 'side' }); snapCamera(); const pr = beam(5, -2.8, { h: 13, w: 5, k: 0.24, color: '#ffe6b0' }); pr.ring.visible = false; bg(pr.show(2)); await title(4); await toMarker(0.8, 1.4, '走到他們身邊'); face('side'); bg(camTo({ shiftX: 3.2, half: 4.7 }, 3));
  let sn = new Actor('snake:coil', 5.8, 0.3, { anim: true, fps: 2 }); const snk = { go: 0 }; onUpdate(dt => { sn.frame(dt); if (snk.go) { sn.p.x += 0.36 * dt; sn.p.z -= 0.05 * dt; sn.p.y = groundAt(sn.p.x, sn.p.z) - 0.08; if (R() < dt * 9) P().emit({ x: sn.p.x - 1, y: sn.p.y + 0.15, z: sn.p.z + 0.1, vy: 0.4, life: 1, size: 0.06, color: '#b88a5c', bright: 0.8, solid: 0.6 }); } });
  await say(14, { hold: 1, hooks: { 0: () => play('word'), 2: () => { play('low'); bg(tweenEnv({ vig: 0.7, sat: 0.8 }, 2)); }, 4: () => { const o = sn; bg(tween(0.7, t => o.u.uBirth.value = Math.max(0.001, 1 - t)).then(() => { o.remove(); })); bg(wait(0.6).then(() => { sn = new Actor('snake:crawl', 5.6, 0.5, { anim: true, fps: 7, birth: 0.3 }); sn.p.y -= 0.08; return sn.birth(0.6); }).then(() => snk.go = 1)); } } });
  const star = beam(8.4, -24, { h: 0.1, w: 0.1, k: 0 }); star.ring.visible = false; const st = { k: 0 }; onUpdate(dt => { if (st.k > 0 && R() < dt * 30 * st.k) P().emit({ x: rig.x + 2.4 + (R() - 0.5) * 0.25, y: 8.6 + (R() - 0.5) * 0.25, z: -12, life: 0.7, size: 0.16, color: '#fff4d0', bright: 2 }); });
  await say(15, { hold: 1.8, hooks: { 4: () => { play('chime'); bg(tween(3, t => st.k = t)); } } }); // 天邊亮起一顆很小的星
  await say(16, { hold: 1.4, hooks: { 0: () => { play('word'); eve.face('down'); bg(camTo({ half: 4.2, dist: 15.5, shiftX: 3 }, 3)); }, 2: () => petals(24, 4, 8, ['#d8c0c0', '#c8a8b0']), 5: () => adam.look('side') } });
  const wither = (x, z, r, a) => tr.paint(x, z, r, -a);
  await say(17, { hold: 1.4, hooks: { 0: () => { play('word'); eve.face('side', true); adam.face('down'); bg(camTo({ half: 5.4, dist: 19, shiftX: 3.4 }, 4)); }, 5: () => { play('rumble'); let q = 0; bg(tween(6, t => { for (let i = 0; i < 16; i++) { q += 2.4; const r = t * 22 * Math.sqrt(R()); wither(3 + Math.cos(q) * r, Math.sin(q) * r * 0.6, 2.6, 0.32); } }, t => t).then(() => { tr.mask.fill(0); tr.mtex.needsUpdate = true; })); bg(tweenEnv({ ...HAZE, top: '#7c7484', mid: '#b89c8c', bot: '#e0bf98', fog: '#c8a888', sat: 0.82, vig: 0.6 }, 6)); bg(pr.hide(4)); } } });
  // 汗流滿面：陪亞當耕地
  const thorns = Array.from({ length: 26 }, (_, i) => { const a = new Actor('thorn:' + (1 + i % 6), 1 + (i * 7.3) % 21, [-3.4, -2.6, -4.8, 5.3, 5.9, -4][i % 6] + (i % 3) * 0.2, { birth: 0.001, scale: 0.72 + (i % 4) * 0.12, edge: '#b08a6a' }); a.mesh.visible = false; return a; });
  await say(18, { to: 1, hold: 1, keep: true, hooks: { 1: () => { play('low'); thorns.forEach((a, i) => bg(wait(i * 0.09).then(() => { a.mesh.visible = true; return a.birth(1.2); }))); } } });
  const rows = [[6.2, 0.4], [10.2, 0], [14.2, 0.5]]; let n = 0; const txt = () => goal(`陪亞當耕地　${n}／3`); txt(); adam.sp = 1.7; eve.follow(2.6); bg(camTo({ half: 5, dist: 18, shiftX: 1.4 }, 3));
  for (const [x, z] of rows) { adam.ai = null; const o = onUpdate(() => pointer({ x: x - 1.2, y: 0, z: z + 1.3 })); bg(adam.go(x - 0.5, z)); await until(() => near(x - 0.8, z + 1.1, 1.5) && Math.abs(adam.p.x - x + 0.5) < 0.15); o(); pointer(null);
    adam.rest = ['dig', false]; adam.look('dig'); const c = new Actor('crop', x + 0.8, z + 0.1, { shadow: false }); c.u.uFrame.value = 0; let sw = 0; const dg = onUpdate(dt => { adam.a.anim = true; adam.a.t += dt * 7; adam.a.u.uFrame.value = Math.floor(adam.a.t) % 4; sw += dt; if (R() < dt * 5) P().emit({ x: adam.p.x + 0.1, y: adam.p.y + 1.6, z: adam.p.z + 0.1, vx: (R() - 0.5) * 0.7, vy: 0.6, g: 5, life: 0.8, size: 0.05, color: '#d8f0ff', bright: 1.1, solid: 0.6 }); if (R() < dt * 10) P().emit({ x: x + 0.3 + R() * 0.7, y: adam.p.y + 0.1, z: z + 0.2, vy: 1.4, vx: (R() - 0.5), g: 6, life: 0.7, size: 0.07, color: '#9a6a44', bright: 0.9, solid: 0.9 }); });
    for (let k = 1; k <= 3; k++) { await wait(0.75); play('step'); c.u.uFrame.value = k; } dg(); adam.rest = ['side', false]; adam.look('side'); n++; play('pop'); txt(); await wait(0.4); }
  goal(''); await say(18, { from: 2, hold: 1.2, hooks: { 2: () => play('chime') } }); adam.face('down');
  bg(camTo({ half: 6.2, dist: 22, shiftX: 0.6, up: 2.6 }, 6)); await say(19, { hold: 3.6, hooks: { 0: () => { input.lock = true; bg(tweenEnv({ ...EVENING, sat: 0.8, fog: '#b08a88', deep: '#3a2a4a' }, 7)); setMood('rest'); }, 3: () => { play('breath'); }, 4: () => { bg(adam.go(13.2, 0.7).then(() => adam.face('down'))); }, 5: () => { play('low'); P().burst(200, (i, r) => ({ x: rig.x + (r() - 0.5) * 16, y: 0.8 + r() * 0.5, z: -4 + r() * 7, vx: 0.9 + r() * 1.2, vy: 0.25 + r() * 0.7, life: 4 + r() * 2.4, size: 0.05 + r() * 0.03, color: ['#c79a68', '#e0bc88', '#9a6a44'][i % 3], bright: 0.95, solid: 0.7, sw: 0.5 })); } } });
  input.lock = false; await fade(1, 1.8, '#1c1a30');
}

// ═════════ 五　夏娃 ═════════
async function mother() {
  begin({ ...NIGHT, stars: 0.12, sat: 1, hemiI: 0.85, keyI: 1.2 }, { pitch: 9, up: 2.2, half: 4.6 }); refs.sky.u.moonOn.value = 1; Object.assign(sky, { ma: -0.14, me: view.portrait ? 0.2 : 0.19 }); setMood('night'); makeTerrain({ x0: -22, w: 56, z0: -30, d: 42, h: fieldH, green: 0 }); skyline(5, true, 0.5);
  plant([[-5, -5.4, 'olive'], [10.4, -5, 'fig'], [6.8, -6.6, 'cypress:2'], [-1.6, -4.2, 'thorn:2'], [8.2, -3.4, 'thorn:4'], [0.4, 5.2, 'thorn:1'], [7, 5, 'rock:5'], [-6.6, 3.8, 'thorn:6']]); const adam = new Person('adam', 3.4, -0.4, { garb: 'leaf' }), eve = new Person('eve', 4.9, -0.4, { garb: 'leaf' }); adam.face('side'); eve.face('side', true);
  spawn(-2.6, 1.4, { bounds: [-5, 9, -2.6, 4.2], dir: 'side' }); snapCamera(); const lamp = { k: 0.35 }; onUpdate(() => { lampA.position.set(4.2, 3, 1); lampA.color.set('#ffd9a0'); lampA.distance = 9; lampA.intensity = 8 * lamp.k; }); await title(5); await toMarker(1.6, 1.4, '走到他們身邊', { color: '#cddcff' }); face('side'); bg(camTo({ half: 4, dist: 15, shiftX: 2.6 }, 3)); setMood('rest');
  const w = word('夏娃', 4.2, 3.7, -3.4, { size: 0.24, color: '#ff9ab8', glow: 0.75, seed: 81 });
  await say(20, { hold: 3.4, hooks: { 1: () => { play('light'); bg(w.form(2.4)); }, 2: () => { play('rise'); for (let i = 0; i < 12; i++) bg(wait(i * 0.22).then(() => play('star'))); bg(tween(5, t => env.stars = 0.12 + t * 0.88)); bg(camTo({ up: 2.8, half: 5 }, 4)); // 一點一點的生命，往天上去成為眾星
    let t0 = 0; const o = onUpdate(dt => { t0 += dt; for (let i = 0; i < 3; i++) P().emit({ x: 4.6 + (R() - 0.5) * 3.4, y: 0.9 + R() * 0.6, z: -0.6 + (R() - 0.5) * 2, vx: (R() - 0.5) * 2.2, vy: 1.6 + R() * 2.6, vz: -R() * 2.4, life: 3 + R() * 1.6, size: 0.05 + R() * 0.04, color: ['#ffd9e4', '#fff0c8', '#d8e8ff'][i], bright: 1.4, sw: 0.4 }); if (t0 > 4.4) o(); }); } } });
  bg(w.fade(2)); const b = beam(4.2, -0.3, { h: 13, w: 5, k: 0.42 }); adam.face('down'); eve.face('down');
  await say(21, { hold: 3.2, hooks: { 0: () => { play('word'); bg(b.show(2)); bg(tween(3, t => lamp.k = 0.35 + t * 0.55)); }, 2: () => { play('chime'); bg(adam.wear('skin')); }, 3: () => { play('light'); bg(eve.wear('skin')); bg(adam.go(3.8, -0.4).then(() => adam.face('down'))); bg(eve.go(4.6, -0.4).then(() => eve.face('down'))); } } });
  bg(b.hide(2)); await fade(1, 1.7, '#fff3d6');
}

// ═════════ 六　出園子 ═════════
const GX = 15; // 園子東邊的出口
const gateH = (x, z) => { const y = 0.75 + (x < GX && vnoise(x * 0.2 + 11, z * 0.24) > 0.7 ? 0.25 : 0); if (Math.abs(x - GX) < 1.6 && z < -2.7) return 2.75 + (vnoise(x, z * 0.6) > 0.5 ? 0.5 : 0); return x > GX ? y + (vnoise(x * 0.24, z * 0.26) > 0.6 ? 0.25 : 0) + smooth(-7, -16, z) * vnoise(x * 0.14, z * 0.16) * 3 : y; };
async function out() {
  begin({ ...EDEN, ...DAWN, sat: 1, bot: '#ffe0b0', rays: 0.1, hemiI: 1.3, keyI: 2.1, fogN: 14, fogF: 60 }, { pitch: 10, up: 1.9, half: 4.9 }); sunOn(0.12, view.portrait ? 0.13 : 0.13); setMood('eden'); const tr = makeTerrain({ x0: -20, w: 70, z0: -30, d: 42, h: gateH, green: 0 }); for (let x = -20; x < GX + 1; x += 1.5) for (let z = -29; z < 12; z += 1.5) tr.paint(x, z, 2.4, 2); skyline(6, true, 0.8); makeFlora(900, { x0: -12, x1: GX - 1, z0: -8, z1: 7, minH: 0.45, flowers: 0.5, crop: 0.04, s: 0.74 });
  const [life] = plant([[-0.6, -4.6, 'great:life', 0.74], [-6, -5, 'olive'], [4.4, -5.4, 'apple'], [7.6, -4.2, 'pomegranate'], [10.6, -5.8, 'cypress:1'], [12.2, -4.2, 'fig'], [9, -8, 'palm'], [2.4, -8, 'orange'], [GX, -3.8, 'bush:4'], [GX - 0.6, -5.4, 'cypress:3'], [GX + 0.7, -6.6, 'cypress:4'], [3.4, 5.9, 'bush:2'], [10, 6, 'bush:5'], [20, -4.4, 'thorn:2'], [23.4, -3.4, 'thorn:4'], [26, 4.8, 'thorn:6'], [28, -4.2, 'thorn:1'], [31, -3, 'thorn:2'], [19, 5.4, 'rock:3'], [25, -6, 'rock:1'], [33, 5, 'rock:5']]); const gl = { k: 1 };
  onUpdate(dt => { life.u.uTint.value.set('#ffe28a').multiplyScalar(0.07 * gl.k); if (R() < dt * 10 * gl.k) P().emit({ x: -0.6 + (R() - 0.5) * 6, y: 2.4 + R() * 4, z: -4.3, vy: -0.3, life: 3, size: 0.05, color: '#ffeeb0', bright: 1.2, sw: 0.5 }); });
  const adam = new Person('adam', 2, -0.2, { garb: 'skin', sp: 2.3 }), eve = new Person('eve', 0.9, -0.5, { garb: 'skin', sp: 2.3 }); adam.face('up'); eve.face('up'); spawn(-4.4, 1.3, { bounds: [-7, 30, -2.2, 4.4], dir: 'side' }); snapCamera(); await title(6);
  await toMarker(-1.6, 1.4, '走到生命樹前'); face('up'); bg(camTo({ half: 5.4, dist: 19, shiftX: 0.6, up: 2.4 }, 3)); await say(22, { hold: 1.8, hooks: { 0: () => play('word'), 4: () => { play('star'); bg(tween(2, t => gl.k = 1 + 2 * t)); }, 5: () => bg(tween(2, t => gl.k = 3 - 2 * t)) } });
  // 一起走出去：越往東，顏色越少
  const A = { ...EDEN, ...DAWN, sat: 1, bot: '#ffe0b0', hemiI: 1.3, keyI: 2.1 }, B = { ...HAZE, top: '#7d8aa8', mid: '#c9b0a0', bot: '#f2cfa0', fog: '#d8b898', hemiI: 1.15, keyI: 1.8, sat: 0.8 }, ks = ['top', 'mid', 'bot', 'fog', 'hemi', 'ground', 'key', 'hemiI', 'keyI', 'sat'], C1 = new T.Color(), mix = { on: true, k: 0 };
  onUpdate(dt => { if (!mix.on) return; const to = smooth(GX - 5, GX + 5, me.p.x); mix.k = lerp(mix.k, to, 1 - Math.exp(-2 * dt)); for (const q of ks) env[q].isColor ? env[q].set(A[q]).lerp(C1.set(B[q]), mix.k) : env[q] = lerp(A[q], B[q], mix.k); });
  adam.rest = eve.rest = ['side', false]; adam.lead(24.6, 0, 3.8); eve.ai = () => { const dx = adam.p.x - 1.2 - eve.p.x; if (Math.abs(dx) > 0.35 || Math.abs(adam.p.z - 0.3 - eve.p.z) > 0.3) eve.to = { x: adam.p.x - 1.2, z: adam.p.z - 0.3 }; };
  bg(camTo({ half: 4.9, dist: 17.5, shiftX: 1.2, up: 1.9 }, 3)); await say(23, { to: 1, hold: 0.8, keep: true, hooks: { 0: () => play('word') } }); goal('陪他們走出園子'); let passed = false; const pt = onUpdate(() => { pointer({ x: Math.min(23.4, adam.p.x - 0.6), y: 0, z: 1.3 }); if (!passed && me.p.x > GX) { passed = true; setMood('dust'); play('breath'); wind(50); } });
  await until(() => adam.p.x > 24.4 && near(24, 1, 2.4)); pt(); pointer(null); goal(''); eve.ai = null; bg(eve.go(23.4, -0.4)); await say(23, { from: 2, hold: 1.2, hooks: { 2: () => { adam.rest = ['dig', false]; adam.look('dig'); play('step'); } } });
  // 回頭看：東邊的道路被把守
  input.lock = true; adam.face('side', true); eve.face('side', true); face('side', true); bg(camTo({ shiftX: GX - me.p.x, half: 6.6, dist: 23, up: 2.8 }, 4)); mix.on = false; bg(tweenEnv({ sat: 0.95 }, 3));
  const ch = [[GX - 3.6, -2.4], [GX + 3.6, -2.4]].map(([x, z]) => new Actor('cherub', x, z, { y: 0.9, anim: true, fps: 3, birth: 0.001, shadow: false, edge: '#fff6d0', scale: 0.86 })), sw = new Actor('sword', GX, 0.2, { y: 1, anim: true, fps: 12, birth: 0.001, shadow: false, scale: 1.15, edge: '#ffb050' }), fl = { k: 0, c: 0 };
  onUpdate(dt => { ch.forEach((c, i) => { c.frame(dt); c.p.y = 0.9 + Math.sin(G.time * 1.1 + i * 2) * 0.16; c.u.uTint.value.set('#ffdf9a').multiplyScalar(0.16 * fl.c); }); sw.frame(dt); sw.p.y = 1.15 + Math.sin(G.time * 1.7) * 0.25; sw.p.x = GX + Math.sin(G.time * 1.5) * 1.5; sw.mesh.rotation.y = G.time * 2.4; sw.mesh.rotation.z = Math.sin(G.time * 1.5) * 0.5; sw.u.uTint.value.set('#ff8a30').multiplyScalar(0.3 * fl.k); lampA.position.set(sw.p.x, 2.8, 1); lampA.color.set('#ff9a40'); lampA.distance = 12; lampA.intensity = 12 * fl.k; lampB.position.set(GX, 4, 0.6); lampB.color.set('#ffe6a8'); lampB.distance = 13; lampB.intensity = 5 * fl.c;
    if (R() < dt * 60 * fl.k) P().emit({ x: sw.p.x + (R() - 0.5) * 0.6, y: sw.p.y + 0.8 + R() * 2.4, z: sw.p.z + 0.1, vx: (R() - 0.5) * 1.6, vy: 0.9 + R() * 1.4, life: 0.9, size: 0.08, color: R() < 0.5 ? '#ffb040' : '#ff6a20', bright: 1.4 }); });
  await wait(1.4); await say(24, { hold: 3.4, hooks: { 0: () => play('low'), 2: () => { play('light'); ch.forEach((c, i) => bg(wait(i * 0.4).then(() => c.birth(2.2)))); bg(tween(2.4, t => fl.c = t)); }, 3: () => { play('rise'); bg(sw.birth(1.4)); bg(tween(1.4, t => fl.k = t)); }, 5: () => bg(tween(2, t => gl.k = 1 + t * 2)) } });
  // 太陽升起，他們往前走
  bg(camTo({ shiftX: 2.6, half: 7, dist: 25, up: 3 }, 5)); setMood('rest'); adam.rest = eve.rest = ['side', false]; adam.sp = eve.sp = 0.9; bg(adam.go(29.4, -0.3)); bg(eve.go(28.4, -0.5)); bg(tweenEnv({ ...EDEN, ...DAWN, rays: 0.12, sat: 0.95, bot: '#ffdca0' }, 6)); await wait(6.5); input.lock = false; await fade(1, 1.8, '#fff3d6');
}

export const SCENES = [serpent, fruit, where, ground, mother, out];
