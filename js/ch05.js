// 創世記第五章：六幕。每個人有一棵樹；旅人往前走一步，就是許多年。只有以諾那一段沒有落葉，也沒有石堆
import { G, env, tweenEnv, tween, wait, until, bg, onUpdate, rig, clamp, lerp, smooth, snapCamera, lampA, lampB, view, T } from './engine.js';
import { refs, makeTerrain, makeFlora, Actor, beam, word, glyph, groundAt } from './world.js';
import { S, say, goal, pointer, age } from './story.js';
import { spawn, me, input, face } from './hero.js';
import { play, setMood } from './audio.js';
import { art } from './art.js';
import { R, P, LIGHT, DUSK, NIGHT, NIGHTFALL, DAWN, near, fade, toMarker, sky, sunTo, begin, camTo, title, vnoise, skyline, plant, flock, wander, Person, petals } from './stagecraft.js';
import { EDEN, sunOn } from './ch02.js';
import { talk, above, fieldH } from './ch03.js';
import { wind, greens, carry, work, presence, flockOf, baby } from './ch04.js';

// ── 四季的日光，和同一季的夜 ──
export const DAY = {
  spring: { ...EDEN, top: '#4a94d8', mid: '#a8d8e8', bot: '#fdeccb', fog: '#dcecd8', hemiI: 1.4, keyI: 2.5, sat: 1.05 },
  summer: { ...EDEN, top: '#2f78c8', mid: '#8cc4dc', bot: '#f8e6a8', fog: '#dce0b4', key: '#ffe49a', hemiI: 1.4, keyI: 2.8, sat: 1.08 },
  autumn: { ...EDEN, top: '#5a7cb0', mid: '#d8b898', bot: '#ffce8c', fog: '#dcb48c', key: '#ffc47c', hemi: '#ffe6cc', hemiI: 1.25, keyI: 2.3, sat: 1.02 },
  winter: { ...EDEN, top: '#7c94b8', mid: '#b8c6d6', bot: '#e8e6e8', fog: '#c4ced8', key: '#e8f0ff', hemi: '#e4ecff', ground: '#6a7488', hemiI: 1.35, keyI: 1.7, sat: 0.72 },
  dawn: { ...EDEN, ...DAWN, top: '#6a86c4', mid: '#e8b8b0', bot: '#ffdcac', fog: '#e4c4b4', hemiI: 1.3, keyI: 2, sat: 1 },
  storm: { ...EDEN, top: '#33405c', mid: '#66748a', bot: '#b4b2b0', fog: '#7c8694', key: '#c8d4e8', hemi: '#c4d0e4', hemiI: 1.05, keyI: 1.2, sat: 0.75 },
  gold: { ...EDEN, top: '#5a94d0', mid: '#cfe0d0', bot: '#ffeaa8', fog: '#f0e4b8', key: '#ffe6a0', hemi: '#fff6dc', hemiI: 1.45, keyI: 2.7, sat: 1.05 },
};
const DARK = { ...NIGHT, top: '#0a1034', mid: '#1c2a62', bot: '#4a5a94', fog: '#2c3a6c', hemiI: 0.95, keyI: 1.2, sat: 1 };
const LEAF = { spring: ['#ffc6c4', '#fff0ee', '#f08fa0', '#b2d870'], summer: ['#62ac4c', '#9cd060', '#38803e', '#ffe88a'], autumn: ['#d27028', '#f2a844', '#9a3e1a', '#ffe08a'], winter: ['#ffffff', '#d6e2ee', '#a8b8d0', '#ffffff'], olive: ['#9db089', '#c9d3ad', '#71896a', '#e8e0b0'], gold: ['#ffe894', '#eac452', '#fffbe0', '#ffc04a'] };
const KS = ['top', 'mid', 'bot', 'fog', 'hemi', 'ground', 'key'], KN = ['hemiI', 'keyI', 'sat'];
// 歲月的天空：走一段路，日夜就輪轉幾回（一回至少三秒，不閃爍）
export function yearSky(season, night = 0.85) {
  const Y = { d: {}, c: 0, turn: 0 }, n = {}; for (const k of KS) { Y.d[k] = new T.Color(DAY[season][k]); n[k] = new T.Color(DARK[k]); } for (const k of KN) Y.d[k] = DAY[season][k]; refs.sky.u.sunOn.value = 1;
  Y.to = (s, d = 3) => { const f = {}; for (const k of KS) f[k] = Y.d[k].clone(); for (const k of KN) f[k] = Y.d[k]; const g = Object.fromEntries(KS.map(k => [k, new T.Color(DAY[s][k])])); return tween(d, t => { for (const k of KS) Y.d[k].copy(f[k]).lerp(g[k], t); for (const k of KN) Y.d[k] = lerp(f[k], DAY[s][k], t); }); };
  onUpdate(() => { const c = (0.5 - 0.5 * Math.cos(Y.turn * 6.2832)) * night, f = ((Y.turn + 0.5) % 1 + 1) % 1; for (const k of KS) env[k].copy(Y.d[k]).lerp(n[k], c); for (const k of KN) env[k] = lerp(Y.d[k], DARK[k], c); env.stars = c; refs.sky.u.sunOn.value = clamp(1 - c * 1.5) * (Y.sun ?? 1); sky.sa = lerp(-0.42, 0.18, f); sky.se = -0.02 + 0.17 * Math.sin(f * 3.1416); });
  return Y;
}
export const snow = k => onUpdate(dt => { const q = k(); if (R() < dt * 34 * q) P().emit({ x: rig.x + (R() - 0.5) * 15, y: 8, z: -6 + R() * 10, vx: -0.4, vy: -1.1 - R() * 0.6, life: 6, size: 0.06 + R() * 0.04, color: '#ffffff', bright: 0.95, solid: 0.9, sw: 0.8, floor: 0.75 }); });
export const numeral = (n, x, y, z, o = {}) => { const s = o.size || 0.24, t = String(n), w = s * 7.6, gs = [...t].map((c, i) => glyph(c, x + (i - (t.length - 1) / 2) * w, y, z, { glow: 0.5, color: '#e0862a', ...o, size: s, seed: 150 + i })); return { form: d => Promise.all(gs.map(g => g.form(d))), fade: d => Promise.all(gs.map(g => g.fade(d))) }; };
export const old = p => { if (p.kind.endsWith('+')) return; p.kind += '+'; p.look(p.d || 'down', p.a.flip); };
// 歸回塵土：人慢慢安靜下來，化成塵，落在樹下
export const dust = async p => { p.stay(); p.rest = ['down', false]; p.look('down'); p.a.u.uEdge.value.set('#6a5038'); const off = onUpdate(dt => { if (R() < dt * 34) P().emit({ x: p.p.x + (R() - 0.5) * 0.9, y: p.p.y + 0.4 + R() * 1.5, z: p.p.z + 0.1, vx: 0.25, vy: -0.35 - R() * 0.3, life: 1.8, size: 0.05, color: '#d8b88c', bright: 0.85, solid: 0.7, sw: 0.4, floor: p.p.y }); }); await tween(2.4, t => p.a.u.uBirth.value = 0.999 * (1 - t) + 0.001); off(); p.a.mesh.visible = false; };

// ── 一生：生了孩子 → 走過他的年歲 → 落葉歸根 ──
class Life {
  constructor(o) { Object.assign(this, { len: 7.4, tree: 'summer', cycles: 2, rate: 0.15, shade: -3.2, ...o }); const x = this.x; this.tx = x + (o.tx ?? 6); this.p = 0;
    this.man = o.man || new Person(o.who, x + 1.4, -0.7, { garb: o.garb }); if (o.man) bg(o.man.go(x + 1.4, -0.7)); this.wife = new Person(o.wife || 'woman', x + 2.6, -0.8, { garb: o.wg || 'wool' }); this.man.rest = ['side', false]; this.wife.face('side', true);
    this.t = new Actor(`life:${this.tree}${o.big ? ':big' : ''}`, this.tx, this.shade, { sway: 0.05, scale: o.scale || 1 }); this.t.k = 0; onUpdate(() => { this.t.u.uFrame.value = this.t.k; }); this.tag = talk(o.name, above(this.man.p)); }
  async bear(v, at, hooks = {}, text) { // 某某活到幾歲，生了……
    await toMarker(this.x - 0.3, 1.5, text || `走到${this.name}身邊`, { color: '#ffe2a0' }); face('side'); bg(camTo({ half: 4.6, dist: 16.5, shiftX: 2.2 }, 2.5)); this.tag.on = true; const c = talk(this.child || '', v3 => { const w = this.wife.p; v3.set(w.x, w.y + 2.25, w.z); });
    await say(v, { hold: 1, hooks: { 0: () => { age(this.name, 0); bg(tween(1.7, t => age(this.name, this.born * t))); }, [at]: () => { this.b = baby(this.wife, this.cg || 'wool'); play('light'); this.man.face('side'); this.tag.on = false; if (this.child) c.on = true; }, ...hooks } }); c.on = false; this.tag.on = false;
  }
  walk(v, o = {}) { // 又活了幾年：年歲跟著腳步走
    const m = this.man, x0 = this.x + 1.4, x1 = this.x + this.len; let heir, kids = 0; const fam = o.fam || [['girl', 'plum', 1.6, 0.64], ['woman', 'sky', 2.9, 1], ['boy', 'ochre', 4.1, 0.64], ['man', 'moss', this.len + 0.5, 1]];
    m.rest = ['side', false]; m.lead(x1, -0.7, 3.6); goal(o.text || `陪${this.name}走過他的年歲`); bg(camTo({ shiftX: 1.7, half: 4.9, dist: 17 }, 3));
    const off = onUpdate(dt => { pointer({ x: Math.min(x1 - 1.1, m.p.x - 1.2), y: 0, z: 1.5 }); const raw = clamp((m.p.x - x0) / (x1 - x0)); this.p = Math.min(raw > 0.95 ? 1 : raw, this.p + dt * this.rate); const p = this.p; age(this.name, lerp(this.born, this.total, p)); if (this.sky) this.sky.turn = this.turn0 + this.cycles * p; this.t.k = Math.min(5, Math.floor(p * 5.99)); o.tick?.(p);
      while (kids < fam.length && p > (kids + 1) / (fam.length + 1)) { const [k, g, dx, s] = fam[kids++], q = new Person(k, this.x + dx, -2 - (kids % 2) * 0.4, { garb: g, scale: s, birth: 0.001 }); bg(q.a.birth(1.2)); q.face(kids % 2 ? 'side' : 'down'); play('pop'); }
      if (this.b && p > 0.14) { this.b.drop(); this.b = null; if (this.kid) { heir = new Person(this.kid[0], this.wife.p.x, -1.3, { garb: this.kid[1], scale: 0.64, sp: 3 }); heir.ai = () => { if (Math.abs(m.p.x - 1.2 - heir.p.x) > 0.5) heir.to = { x: m.p.x - 1.2, z: -1.3 }; }; } }
      if (heir && !this.heir && p > 0.55) { const a = this.heir = new Person(this.kid[0], heir.p.x, heir.p.z, { garb: this.kid[1], sp: 2.4, birth: 0.4 }); bg(a.a.birth(0.9)); a.ai = heir.ai && (() => { if (Math.abs(m.p.x - 1.2 - a.p.x) > 0.5) a.to = { x: m.p.x - 1.2, z: -1.3 }; }); heir.ai = null; heir.a.remove(); }
      if (p > 0.72) { old(m); old(this.wife); } });
    this.turn0 = this.sky ? Math.round(this.sky.turn) : 0; const done = () => { off(); pointer(null); goal(''); };
    return Promise.all([say(v, { hold: 0.6, hooks: o.hooks }), until(() => this.p >= 1)]).then(done);
  }
  async rest(v, hooks = {}, hold = 2.2) { // 共活了幾歲就死了
    const m = this.man, tall = view.portrait, big = this.big ? 1.5 : 1; m.stay(); this.heir && (this.heir.ai = null, this.heir.to = null, this.heir.face('side')); bg(m.go(this.tx + 0.9, -1.9)); face('up'); bg(camTo({ shiftX: this.tx - me.p.x + (tall ? 0 : 1.2), half: this.big ? 5.8 : 4.8, dist: this.big ? 21 : 17.5, up: this.big ? 3 : 2.3 }, 2.5));
    const n = numeral(this.total, this.tx + (tall ? 0 : -6), tall ? (this.big ? 11.4 : 7.6) : 4.4, this.shade - 0.6, { size: tall ? 0.22 : 0.2 }); this.tag.on = true;
    await say(v, { hold, hooks: { 0: () => { age(); play('rise'); bg(n.form(1.8)); }, 2: () => { play('breath'); this.tag.on = false; bg(n.fade(2.6)); this.fall(); bg(dust(m).then(() => { const c = new Actor('cairn', this.tx + 0.95, -2, { scale: 0.62, birth: 0.001 }); return c.birth(1.2); })); if (this.heir) this.heir.rest = ['glum', false], this.heir.look('glum'); this.wife.face('glum'); }, ...hooks } });
  }
  fall(n = 90) { const s = this.big ? 1.75 : 1, c = LEAF[this.leaf || this.tree]; P().burst(n * s | 0, (i, r) => ({ x: this.tx + (r() - 0.5) * 4 * s, y: 2.6 * s + r() * 3.4 * s, z: this.shade + 0.2 + r() * 0.8, vx: 0.3 + r() * 0.5, vy: -0.35 - r() * 0.6, life: 4 + r() * 3, size: 0.07 + r() * 0.05, color: c[i % c.length], bright: 0.95, solid: 0.9, sw: 1.4, floor: 0.8 })); bg(wait(0.5).then(() => { this.t.k = 6; })); }
}
const road = (x1, season, o = {}) => { // 一條往前的長路
  const tr = makeTerrain({ x0: -20, w: x1 + 40, z0: -30, d: 42, h: o.h || fieldH, green: 0 }); (o.green || [[-20, x1 + 20, 1.9]]).forEach(g => greens(tr, ...g)); for (let x = -14; x < x1 + 12; x += 1.1) tr.paint(x, 0.9 + Math.sin(x * 0.4) * 0.3, 1.5, -1.2); // 走出來的小路
  skyline(6, true, 0.85); makeFlora(o.flora || 1100, { x0: -12, x1: x1 + 10, z0: -8, z1: 7, minH: 0.45, flowers: 0.35, crop: 0.03, s: 0.72 }); return tr; };
export const warm = (...n) => n.forEach(q => art(q)); // 先把樹畫好，走路時才不會頓

// ═════════ 一　亞當 ═════════
async function adamLife() {
  begin({ ...LIGHT, refl: 0, spark: 0 }, { pitch: 9, up: 2.1, half: 4.6 }); setMood('light'); warm('life:spring'); makeTerrain({ x0: -24, w: 48, z0: -26, d: 38, h: () => 0.75, green: 0 }); spawn(-3, 1.4, { bounds: [-5, 5, -1, 4], dir: 'side' });
  const him = new Person('adam', 0.7, -0.8, { garb: 'light', birth: 0.001 }), her = new Person('eve', 2, -0.8, { garb: 'light', birth: 0.001 }), w = word('人', 1.35, 4.3, -4.4, { size: 0.34, color: '#a04a1a', glow: 0.3, seed: 161 }), pr = presence(1.35, -2.4, 0.4, 5); him.face('down'); her.face('down'); him.a.mesh.visible = her.a.mesh.visible = false; snapCamera(); await title(1);
  await toMarker(-1.2, 1.5, '走進光裡', { color: '#fff2c4' }); face('side'); bg(camTo({ shiftX: 2.5, half: 4.4, dist: 16 }, 3)); const show = p => { p.a.mesh.visible = true; play('light'); bg(p.a.birth(2)); P().burst(40, (i, r) => ({ x: p.p.x + (r() - 0.5) * 2, y: 0.8 + r() * 2.4, z: p.p.z + 0.1, vx: 0, vy: 0.5, life: 2, size: 0.05, color: '#fff6d0', bright: 1.4 })); };
  await say(1, { hold: 1, hooks: { 2: () => { bg(pr.to(1, 2)); play('word'); }, 3: () => show(him) } });
  await say(2, { hold: 2, hooks: { 0: () => show(her), 2: () => { play('chime'); him.face('side'); her.face('side', true); }, 3: () => { bg(w.form(2)); him.face('down'); her.face('down'); } } }); await fade(1, 1.4, '#fff3d6');
  // 園子外面的歲月
  G.updates.clear(); begin(DAY.spring, { pitch: 10, up: 1.9, half: 4.8 }); setMood('rest'); const sk = yearSky('spring'); road(12, 'spring'); plant([[-5.4, -5.4, 'fig'], [15, -6, 'olive'], [11.6, -7, 'cypress:3'], [-4.6, 5.4, 'bush:2'], [14.4, 5.6, 'rock:3']]); new Actor('tent:1', 1.6, -4.4); flockOf(3, 11.6, -3.4, 3);
  spawn(-3, 1.4, { bounds: [-5, 11, -1, 4.4], dir: 'side' }); snapCamera(); bg(fade(0, 1.6));
  const L = new Life({ x: 0.8, who: 'adam', garb: 'skin', wife: 'eve', wg: 'skin', name: '亞當', child: '塞特', cg: 'moss', kid: ['seth', 'moss'], born: 130, total: 930, tree: 'spring', sky: sk });
  await L.bear(3, 2, { 3: () => { L.man.face('down'); L.wife.face('down'); }, 4: () => { play('chime'); petals(16, 3, 8); } }, '走到亞當身邊'); await L.walk(4); await L.rest(5, {}, 2.8); await fade(1, 1.5, '#fff3d6');
}

// ═════════ 二　塞特、以挪士、該南 ═════════
async function three() {
  begin(DAY.spring, { pitch: 10, up: 1.9, half: 4.8 }); setMood('rest'); warm('life:spring', 'life:summer', 'life:autumn'); const sk = yearSky('spring'); road(34, 'spring', { flora: 1700, green: [[-20, 13, 2], [13, 23, 1.5], [23, 54, 1.1]] });
  plant([[-5.4, -5.4, 'olive'], [3.6, -6.4, 'apple'], [11.4, -6.6, 'cypress:1'], [15.6, -6.4, 'fig'], [21.4, -6.8, 'olive'], [25.6, -6.6, 'orange'], [31.6, -5.6, 'pomegranate'], [36, -6, 'fig'], [-4.6, 5.4, 'bush:1'], [10.6, 5.8, 'bush:4'], [32.4, 5.6, 'rock:2']]); for (let i = 0; i < 9; i++) new Actor('wheat:' + (1 + i % 5), 13.4 + i * 1.5, -5, { sway: 0.1, scale: 0.85, shadow: false }); flockOf(4, 3, -4.4, 3);
  spawn(-3.4, 1.4, { bounds: [-5, 31, -1, 4.4], dir: 'side' }); snapCamera(); await title(2);
  const a = new Life({ x: 0.6, who: 'seth', garb: 'moss', name: '塞特', child: '以挪士', cg: 'sky', kid: ['enosh', 'sky'], born: 105, total: 912, tree: 'spring', sky: sk }); await a.bear(6, 2); await a.walk(7, { text: '往前走，陪塞特走過他的年歲' }); await a.rest(8, {}, 1.8);
  bg(sk.to('summer', 4)); const b = new Life({ x: 10.4, man: a.heir, name: '以挪士', child: '該南', wg: 'ochre', cg: 'ochre', kid: ['kenan', 'ochre'], born: 90, total: 905, tree: 'summer', sky: sk }); await b.bear(9, 2); await b.walk(10); await b.rest(11, {}, 1.8);
  bg(sk.to('autumn', 4)); const c = new Life({ x: 20.2, man: b.heir, name: '該南', child: '瑪勒列', wg: 'plum', cg: 'clay', kid: ['mahal', 'clay'], born: 70, total: 910, tree: 'autumn', sky: sk }); await c.bear(12, 2); await c.walk(13); setMood('dust'); await c.rest(14, {}, 2.4); await fade(1, 1.5, '#e8d8c8');
}

// ═════════ 三　瑪勒列、雅列 ═════════
async function winterSpring() {
  begin(DAY.winter, { pitch: 10, up: 1.9, half: 4.8 }); setMood('grief'); warm('life:winter', 'life:olive'); const sk = yearSky('winter'), w = { k: 1 }; road(24, 'winter', { flora: 760, green: [[-20, 11, 0.55], [11, 44, 1.8]] }); snow(() => w.k);
  plant([[-5.6, -5.2, 'rock:2'], [3.4, -6.4, 'cypress:4'], [10.4, -6.8, 'cypress:2'], [14.4, -6.4, 'olive'], [21.6, -6, 'apple'], [26, -5.8, 'fig'], [-4.2, 5.4, 'rock:5'], [17.4, 5.8, 'bush:3'], [23.4, 5.6, 'bush:1']]); new Actor('tent:3', 1.2, -4.6); new Actor('tent:1', 24.8, -4.6, { scale: 0.9 });
  spawn(-3.4, 1.4, { bounds: [-5, 22, -1, 4.4], dir: 'side' }); snapCamera(); await title(3);
  const a = new Life({ x: 0.6, who: 'mahal', garb: 'clay', name: '瑪勒列', child: '雅列', wg: 'ash', cg: 'plum', kid: ['jared', 'plum'], born: 65, total: 895, tree: 'winter', sky: sk }); await a.bear(15, 2); await a.walk(16, { fam: [['girl', 'ochre', 1.6, 0.64], ['woman', 'wool', 2.9, 1], ['boy', 'sky', 4.1, 0.64], ['man', 'ash', 7.9, 1]] }); await a.rest(17, {}, 1.8);
  setMood('rest'); bg(sk.to('dawn', 5)); bg(tween(5, t => w.k = 1 - t)); const b = new Life({ x: 10.4, man: a.heir, name: '雅列', child: '以諾', wg: 'sky', cg: 'wool', kid: ['enoch', 'wool'], born: 162, total: 962, tree: 'olive', sky: sk }); await b.bear(18, 2); await b.walk(19); await b.rest(20, {}, 2.4); await fade(1, 1.6, '#fff3d6');
}

// ═════════ 四　以諾 ═════════
async function enoch() {
  const hill = (x, z) => 0.75 + smooth(9, 27, x) * 3.25 + smooth(-7, -16, z) * vnoise(x * 0.14 + 9, z * 0.16) * 2.4; begin(DAY.gold, { pitch: 10, up: 1.9, half: 4.8 }); setMood('rest'); const sk = yearSky('gold', 0.7); road(34, 'gold', { h: hill, flora: 1700 });
  plant([[-5.6, -5.4, 'olive'], [4.4, -6, 'fig'], [9.6, -6.8, 'cypress:2'], [14.6, -5.8, 'apple'], [19.6, -6.6, 'olive'], [-4.4, 5.4, 'bush:3'], [12.4, 5.8, 'bush:5']]); new Actor('tent:2', 2.4, -4.4);
  const e = new Person('enoch', 2.2, -0.7, { garb: 'wool', sp: 1.9 }), wife = new Person('woman', 3.4, -0.8, { garb: 'sky' }), te = talk('以諾', above(e.p)), tm = talk('瑪土撒拉', above(wife.p)); e.face('side'); wife.face('side', true); let b, yr = 65; spawn(-2.8, 1.4, { bounds: [-5, 26.4, -1.6, 4.4], dir: 'side' }); snapCamera(); await title(4);
  await toMarker(0.6, 1.5, '走到以諾身邊'); face('side'); bg(camTo({ half: 4.6, dist: 16, shiftX: 2.2 }, 3)); te.on = true; await say(21, { hold: 1.2, hooks: { 0: () => bg(tween(1.6, t => age('以諾', 65 * t))), 2: () => { b = baby(wife, 'moss'); play('light'); te.on = false; tm.on = true; } } }); tm.on = te.on = false;
  // 與神同行：身邊有一道光，走過的地方開花
  const pr = presence(e.p.x + 1.3, -1.6, 0.5, 6), w = word('同行', 4.6, 5, -5.6, { size: 0.23, color: '#d07a20', glow: 0.55, seed: 171 }); onUpdate(() => { pr.x = lerp(pr.x, e.p.x + 1.25, 0.05); pr.lift = groundAt(pr.x, -1.6); }); const lil = []; onUpdate(() => { const x = Math.floor(e.p.x / 0.8) * 0.8; if (pr.k > 0.4 && !lil.includes(x) && e.to) { lil.push(x); const a = new Actor('lily', x, -0.35 - (lil.length % 3) * 0.35, { shadow: false, scale: 0.85 }); bg((async () => { for (let f = 0; f < 4; f++) { a.u.uFrame.value = f; await wait(0.22); } })()); } });
  const walkOn = async () => { goal('跟上以諾的腳步'); e.rest = ['side', false]; e.lead(24.4, -0.7, 3.8); let p = 0, kids = 0; const fam = [['girl', 'ochre', 6, 0.64], ['man', 'moss', 9.4, 1], ['woman', 'plum', 12.6, 1], ['boy', 'clay', 15.8, 0.64], ['man', 'sky', 19, 1]]; const off = onUpdate(dt => { pointer({ x: Math.min(22.6, e.p.x - 1.3), y: 0, z: 1.5 }); const raw = clamp((e.p.x - 2.2) / 22.2); p = Math.min(raw > 0.97 ? 1 : raw, p + dt * 0.1); yr = lerp(65, 365, p); age('以諾', yr); sk.turn = 3 * p; while (kids < fam.length && e.p.x > fam[kids][2] - 1.5) { const [k, g, x, s] = fam[kids++], q = new Person(k, x, -2.6, { garb: g, scale: s, birth: 0.001 }); bg(q.a.birth(1)); q.face('down'); play('pop'); } }); await until(() => p >= 1 && near(22.8, 1.5, 2.2)); off(); pointer(null); goal(''); };
  await say(22, { hold: 1.6, hooks: { 1: () => { play('rise'); setMood('light'); bg(pr.to(1, 2.4)); bg(w.form(2.4)); e.face('up'); }, 2: () => { b?.drop(); b = null; const kid = new Person('methu', 3.6, -0.2, { garb: 'moss', scale: 0.64 }); kid.face('side', true); e.face('side'); } } }); bg(w.fade(2.4)); bg(camTo({ shiftX: 1.7, half: 4.9, dist: 17, up: 2.1 }, 3)); await walkOn();
  // 山頂
  input.lock = true; face('side'); const tall = view.portrait, n = numeral(365, tall ? 24.4 : 19.2, tall ? 10.4 : 8.2, -5, { size: 0.23, color: '#c8661a' }); bg(camTo({ shiftX: 24.4 - me.p.x, half: 5, dist: 18, up: 2.7 }, 3)); te.on = true; e.face('down'); await say(23, { hold: 2, hooks: { 0: () => { age(); play('rise'); bg(n.form(2)); }, 1: () => { e.face('side', true); } } });
  const up = { k: 0 }; onUpdate(dt => { if (R() < dt * 80 * up.k) P().emit({ x: e.p.x + (R() - 0.5) * 2.4, y: e.p.y + R() * 2, z: e.p.z + (R() - 0.3), vx: 0, vy: 1.8 + R() * 2.6, life: 3.4, size: 0.05 + R() * 0.03, color: ['#fff6d0', '#ffe9a8', '#ffffff'][R() * 3 | 0], bright: 1.6, sw: 0.3 }); });
  await say(24, { hold: 5, hooks: { 0: () => { te.on = false; bg(n.fade(2)); e.sp = 0.9; e.rest = ['up', false]; bg(e.go(25.6, -1.4)); play('chime'); }, 1: () => { play('light'); play('rise'); bg(pr.to(2.6, 2.4)); bg(tween(2.4, t => up.k = t)); const f = refs.sky.u; e.a.u.uEdge.value.set('#fff6d0'); bg(tween(2.6, t => e.a.u.uTint.value.set('#ffe9a8').multiplyScalar(0.6 * t))); bg(wait(1.6).then(() => tween(2.4, t => { e.a.u.uBirth.value = Math.max(0.001, 1 - t); e.a.mesh.position.y += 0.012 * t; })).then(() => { e.a.mesh.visible = false; })); }, 2: () => { bg(wait(1.8).then(() => { bg(pr.to(0.25, 3.4)); return tween(3.4, t => up.k = 1 - 0.85 * t); })); bg(camTo({ up: 3.6, half: 5.8, dist: 21 }, 6)); face('up'); flock('dove', 4, { y: 9, sp: 1.2 }); petals(24, 25, 12, ['#fffbe6', '#ffe894', '#ffffff']); } } });
  input.lock = false; await fade(1, 2, '#fff3d6');
}

// ═════════ 五　瑪土撒拉 ═════════
async function methuselah() {
  begin(DAY.spring, { pitch: 10, up: 2.1, half: 4.8 }); setMood('rest'); const SS = ['spring', 'summer', 'autumn', 'winter', 'gold']; warm('life:spring:big', 'life:summer:big', 'life:autumn:big', 'life:winter:big', 'life:gold:big'); const sk = yearSky('spring'), w = { k: 0 }; snow(() => w.k); road(22, 'spring', { flora: 1300 });
  plant([[-5.6, -5.4, 'fig'], [4.4, -6.6, 'cypress:3'], [21.4, -6.4, 'olive'], [25, -5.6, 'pomegranate'], [-4.4, 5.4, 'bush:2'], [19.4, 5.6, 'bush:5']]); new Actor('tent:1', 1.4, -4.6); flockOf(4, 6, -4, 3);
  spawn(-3.4, 1.4, { bounds: [-5, 18, -1, 4.4], dir: 'side' }); snapCamera(); await title(5); let q = 0;
  const L = new Life({ x: 0.6, who: 'methu', garb: 'moss', name: '瑪土撒拉', child: '拉麥', wg: 'clay', cg: 'plum', kid: ['lamek', 'plum'], born: 187, total: 969, tree: 'spring', big: true, len: 14.4, tx: 11.4, shade: -4, cycles: 4, rate: 0.085, sky: sk }); await L.bear(25, 2);
  await L.walk(26, { text: '這一段路最長，陪瑪土撒拉慢慢走', fam: [['girl', 'ochre', 2.4, 0.64], ['man', 'sky', 4, 1], ['woman', 'wool', 5.6, 1], ['boy', 'clay', 7.4, 0.64], ['woman+', 'plum', 9, 1], ['girl', 'sky', 13.4, 0.64], ['man', 'ochre', 15, 1], ['boy', 'wool', 16.4, 0.64]], tick: p => { const i = Math.min(4, Math.floor(p * 5)); if (i !== q) { q = i; L.tree = L.leaf = SS[i]; L.t.setArt(`life:${SS[i]}:big`); bg(sk.to(SS[i], 1.8)); play('chime'); const c = LEAF[SS[i]]; P().burst(46, (j, r) => ({ x: me.p.x + 2 + (r() - 0.5) * 13, y: 3 + r() * 5, z: -4 + r() * 6, vx: 0.4, vy: -0.6 - r() * 0.4, life: 4.4, size: 0.07, color: c[j % c.length], bright: 0.95, solid: 0.9, sw: 1.2, floor: 0.8 })); } w.k = i === 3 ? 1 : 0; } });
  await L.rest(27, {}, 3.4); await fade(1, 1.6, '#1c2440');
}

// ═════════ 六　挪亞 ═════════
async function noah() {
  begin(DAY.dawn, { pitch: 10, up: 1.9, half: 4.8 }); setMood('dust'); const sk = yearSky('dawn', 0.8); const tr = road(44, 'dawn', { flora: 1500, green: [[-20, 9, 1.9], [9, 27, 0.35], [27, 64, 1]] });
  // 走過前面幾代人的樹
  const NM = ['亞當', '塞特', '以挪士', '該南', '瑪勒列', '雅列', '以諾', '瑪土撒拉'], SE = ['spring', 'spring', 'summer', 'autumn', 'winter', 'olive', 'gold', 'summer']; warm(...SE.map(s => 'life:' + s), 'life:autumn'); NM.forEach((n, i) => { const x = -15.4 + i * 3.1, a = new Actor('life:' + SE[i], x, -3.2, { sway: 0.05, scale: 0.72 }); a.u.uFrame.value = 5; if (n === '以諾') [-0.7, 0, 0.7].forEach(d => { const l = new Actor('lily', x + d, -2.3 + Math.abs(d) * 0.3, { scale: 0.8, shadow: false }); l.u.uFrame.value = 3; }); else new Actor('cairn', x + 0.3, -2.4, { scale: 0.56 }); const t = talk(n, v => v.set(x, 0.75 + 2.5, -2.2)); onUpdate(() => { t.on = Math.abs(me.p.x + 0.4 - x) < 1.6; }); });
  plant([[-19, -5.6, 'olive'], [10.6, -4.6, 'thorn:1'], [13.4, -3.8, 'thorn:2'], [17, -4.4, 'thorn:3'], [15.4, 5.6, 'thorn:5'], [30, -6, 'olive'], [35, -5.4, 'fig']]); const th = [11.4, 14.8, 16.2, 18.6].map((x, i) => new Actor('thorn:' + (1 + i), x, -2.4 - (i % 2) * 0.5, { scale: 0.9 }));
  const lam = new Person('lamek', 13.4, -0.7, { garb: 'plum' }), hoe = work(lam, 'dig', 7, f => { if (f === 3 && near(lam.p.x, 1, 9)) { play('step'); P().burst(7, (i, r) => ({ x: lam.p.x + 0.8, y: lam.p.y + 0.1, z: lam.p.z + 0.2, vx: (r() - 0.5) * 1.4, vy: 1.4 + r(), g: 6, life: 0.7, size: 0.07, color: '#9a6a44', bright: 0.9, solid: 0.9 })); } });
  spawn(-17.4, 1.4, { bounds: [-19, 32, -1, 4.4], dir: 'side' }); snapCamera(); await title(6); bg(camTo({ shiftX: 1, half: 4.8 }, 2)); await toMarker(7.6, 1.5, '沿著他們的樹，一路往前走', { color: '#d8f0a8' }); bg(sk.to('autumn', 4));
  const L = new Life({ x: 12, man: lam, name: '拉麥', wg: 'ochre', cg: 'sky', kid: ['noah', 'sky'], born: 182, total: 777, tree: 'autumn', sky: sk, tx: 6.2 }), w = word('挪亞', 15, 5.2, -5.6, { size: 0.23, color: '#5aa8e0', glow: 0.6, seed: 181 }); lam.rest = ['dig', false];
  await L.bear(28, 2, { 2: () => { hoe(); lam.face('side'); L.b = baby(L.wife, 'sky'); play('light'); } }, '走到拉麥的田裡'); const tn = talk('挪亞', above(L.wife.p));
  await say(29, { hold: 2.4, hooks: { 0: () => { tn.on = true; bg(w.form(2.2)); play('chime'); }, 2: () => { play('word'); setMood('rest'); bg(sk.to('spring', 5)); }, 4: () => { petals(30, 15, 13); th.forEach((a, i) => bg(wait(i * 0.3).then(() => { for (const d of [-0.5, 0.5]) { const l = new Actor('lily', a.p.x + d, a.p.z + 0.4, { scale: 0.85, shadow: false }); bg((async () => { for (let f = 0; f < 4; f++) { l.u.uFrame.value = f; await wait(0.3); } })()); } }))); for (let i = 0; i < 40; i++) tr.paint(10 + R() * 16, -6 + R() * 11, 2.4, 0.5); }, 5: () => { bg(w.fade(2)); wind(40); play('breath'); } } }); tn.on = false;
  await L.walk(30, { fam: [['girl', 'ochre', 1.6, 0.64], ['woman', 'wool', 2.9, 1], ['boy', 'moss', 4.1, 0.64], ['man', 'clay', 7.9, 1]] }); await L.rest(31, {}, 2);
  // 挪亞和三個兒子
  bg(sk.to('dawn', 4)); const nh = L.heir, X = 26; nh.rest = ['side', false]; nh.sp = 2.6; bg(nh.go(X, -0.8)); bg(camTo({ shiftX: 1.4, half: 4.8, dist: 17, up: 2.1 }, 3)); await toMarker(X - 2.4, 1.5, '跟著挪亞再往前走', { color: '#bfe0ff' }); face('side'); await until(() => !nh.to); nh.face('down'); const t0 = talk('挪亞', above(nh.p)), sons = [['shem', 'ochre', '閃'], ['ham', 'clay', '含'], ['japh', 'moss', '雅弗']].map(([k, g, n], i) => { const p = new Person(k, X + 1.4 + i * 1.4, -0.8 + (i % 2) * 0.12, { garb: g, birth: 0.001 }); p.face('down'); p.a.mesh.visible = false; const t = talk(n, above(p.p)); return () => { p.a.mesh.visible = true; play('light'); bg(p.a.birth(1.2)); t.on = true; }; }); bg(camTo({ shiftX: 4.1, half: 5.1, dist: 17.5 }, 2.5));
  await say(32, { hold: 4.6, hooks: { 0: () => { t0.on = true; bg(tween(1.6, t => age('挪亞', 500 * t))); }, 1: () => sons[0](), 2: () => sons[1](), 3: () => { sons[2](); setMood('light'); bg(wait(1.6).then(() => { age(); bg(camTo({ half: 5.8, dist: 21, up: 3 }, 5)); flock('dove', 5, { y: 6, sp: 1.4 }); })); } } });
  await fade(1, 2, '#fff3d6');
}

export const SCENES = [adamLife, three, winterSpring, enoch, methuselah, noah];
