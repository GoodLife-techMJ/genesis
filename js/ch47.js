// 創世記第四十七章：五幕。五個人 → 一百三十歲 → 換糧 → 種子 → 起誓
import { Actor, Beast, EVEN, P, P2, R, above, age, bg, carry, enter, fade, field, figure, fly, gather, input, later, look, me, onUpdate, people, petals, plant, play, presence, release, rig, say, setMood, talk, tally, tentroom, title, toMarker, tweenEnv, until, wait } from './kit.js';
import { BROTHERS, driveHerd, DROUGHT_DAY, faceEveryone, granaryYard, GREEN_DAY, israelAt, josephAt, showName, skyHeight, throneHall, walkEveryone, walkTo } from './egypt.js';

// ═════════ 一　五個人 ═════════
async function fiveBrothers() {
  const { pharaoh, pharaohTag } = throneHall(); setMood('city');
  const joseph = josephAt(11.6, -1.1), josephTag = talk('約瑟', above(joseph.p)), chosen = people(BROTHERS.slice(3, 8).map((brother, index) => [brother.kind, -8 + index * 1.3, -1 - (index % 2) * 0.5, brother.garb]), { sp: 3 }), brothersTag = talk('約瑟的弟兄', above(chosen[2].p)), court = people([['vizier', 20.4, -1.5, 'linen'], ['egypt', 22, -1.3, 'linen']]);
  joseph.face('side'); faceEveryone(court, 'side', true); faceEveryone(chosen, 'side'); enter(1, 1.8, -7, 32, 3.8); await title(1); await toMarker(8.4, 1.8, '走到約瑟身邊'); look(13, [6, 9.6, 7.6], { turn: 'side' });
  await say(1, { hold: 0.8, hooks: { 0: () => showName(josephTag), 4: () => play('sheep'), 7: () => play('chime') } });
  bg(walkEveryone(chosen, 5.4, { spacing: 1.2, delay: 0.1 })); await say(2, { hold: 0.8, hooks: { 0: () => play('step'), 1: () => bg(tally('弟兄', 0, 5, '個', 1)) } }); age(); await until(() => !chosen[4].to);
  await say(3, { hold: 0.8, hooks: { 0: () => showName(pharaohTag), 3: () => { showName(brothersTag); faceEveryone(chosen, 'bow'); play('chime'); } } });
  // 迦南地的羊群沒有草吃
  const height = skyHeight(6.4, 4.7), thinFlock = [['beast:sheep', -3], ['beast:goat', -0.6], ['beast:sheep', 1.8], ['stalk:2', 4]].map(([artName, offset], index) => figure(artName, 12.6 + offset * (P2() ? 0.72 : 1), height, -2.8, { k: index === 3 ? 0.42 : 0.86, color: '#d8c8b0' }));
  await say(4, { hold: 0.9, hooks: { 0: () => faceEveryone(chosen, 'side'), 2: () => { thinFlock.forEach(shape => bg(shape.form(1.1))); play('sheep'); }, 3: () => play('low'), 6: () => { faceEveryone(chosen, 'glum'); play('breath'); } } }); thinFlock.forEach(shape => bg(shape.fade(1.2)));
  await say(5, { hold: 0.7, hooks: { 0: () => { showName(pharaohTag); pharaoh.face('side', true); } } });
  await say(6, { hold: 1.8, hooks: { 1: () => play('chime'), 3: () => { faceEveryone(chosen, 'side'); play('rise'); petals(24, 12, 16, ['#d8f0a0', '#ffe08a']); }, 6: () => play('sheep') } });
  await fade(1, 1.6);
}

// ═════════ 二　一百三十歲 ═════════
async function hundredThirtyYears() {
  const { pharaoh, pharaohTag } = throneHall({ hemiI: 1.05, keyI: 1.15 }); setMood('light');
  const israel = israelAt(-3, -1.1), joseph = josephAt(-4.4, -1.3), israelTag = talk('雅各', above(israel.p)), court = people([['vizier', 20.4, -1.5, 'linen'], ['egypt', 22, -1.3, 'linen']]);
  israel.face('side'); joseph.face('side'); faceEveryone(court, 'side', true); enter(0.4, 1.8, -7, 32, 3); await title(2); israel.lead(11.4, -1.1, 4.4); joseph.lead(9.8, -1.3, 5); let entered = false;
  bg(say(7, { to: 1, hold: 0.8, keep: true, hooks: { 0: () => { showName(israelTag); play('step'); } } }).then(() => entered = true));
  await toMarker(8.4, 1.8, '陪雅各慢慢走到法老面前'); israel.stay(); joseph.stay(); bg(walkTo(israel, 11.4)); bg(walkTo(joseph, 9.8)); await until(() => entered && !israel.to); look(13.4, [5.8, 9.2, 7.4], { turn: 'side' });
  const presenceLight = presence(12.6, -2.6, 0.45, 9);
  await say(7, { from: 2, hold: 1.4, hooks: { 2: () => { israel.face('pray'); play('light'); bg(presenceLight.to(1, 1.6)); pharaoh.face('down'); } } });
  await say(8, { hold: 0.8, hooks: { 0: () => { showName(pharaohTag); pharaoh.face('side', true); israel.face('side'); bg(presenceLight.to(0.3, 1.6)); } } });
  await say(9, { hold: 1.6, hooks: { 0: () => showName(israelTag), 1: () => bg(tally('雅各', 0, 130, '歲', 2.4)), 3: () => play('breath'), 4: () => { israel.face('glum'); play('low'); }, 5: () => play('breath') } }); age();
  await say(10, { hold: 1.4, hooks: { 0: () => { israel.face('pray'); play('light'); bg(presenceLight.to(1, 1.2)); }, 1: () => { bg(walkTo(israel, -4, -1.1, true)); bg(walkTo(joseph, -5.6, -1.3, true)); play('step'); } } }); await fade(1, 1.4);
  // 最好的地
  field({ ...GREEN_DAY }, { x0: -34, w: 112, hill: 0.3, n: 1100, fl: 0.3, cr: 0.1, sun: [-0.2, 0.26] }); plant([[-9, -5.4, 'fig'], [13, -6, 'olive'], [31, -5.6, 'olive'], [-14, 5.8, 'bush:3'], [34, 5.8, 'bush:2']]); setMood('life');
  new Actor('tent:2', 3, -4, { scale: 1.1 }); new Actor('tent:1', 10, -4.4); new Actor('tent:3', 19, -4.1, { scale: 1.06 }); const father = israelAt(4.6, -1.1), son = josephAt(6.4, -1.2), household = people([['reubenm', 9, -1.3, 'ochre'], ['woman', 10.4, -1, 'rose'], ['boy', 11.4, -0.6, 'sky', 0.62], ['judah', 13.6, -1.4, 'plum'], ['girl', 14.8, -0.8, 'sun', 0.72], ['benjamin', 16.4, -1, 'moss', 0.88], ['woman', 20, -1.2, 'lilac'], ['zebu', 21.4, -1.4, 'wool']]);
  for (let index = 0; index < 9; index++) new Beast(['ox', 'sheeps', 'goat', 'sheep'][index % 4], -2 + index * 3, index % 2 ? 3 : -3.6, { s: 0.84, flip: index % 3 === 0 }); father.face('side'); son.face('side', true); faceEveryone(household, 'down'); enter(1, 1.8, -5, 30, 3.8); await fade(0, 1.4);
  const loaves = [6.8, 11.4, 16.4, 21].map((x, index) => new Actor('basket', x, 1.5 + (index % 2) * 0.6, { scale: 0.76 })); let provided = false;
  bg((async () => { await say(11, { hold: 0.6, hooks: { 1: () => play('chime'), 4: () => play('rise') } }); await say(12, { hold: 0.8, hooks: { 0: () => play('heart') } }); provided = true; })());
  await gather(loaves, '幫約瑟把糧食送到各家', loaf => { play('chime'); const receiver = household.reduce((nearest, person) => Math.abs(person.p.x - loaf.p.x) < Math.abs(nearest.p.x - loaf.p.x) ? person : nearest); bg(fly(loaf, () => [receiver.p.x + 0.6, 0.9, -0.5], 0.8, 1).then(() => play('heart'))); }, 1.3);
  await until(() => provided); look(15, [7, 11, 8], { turn: 'up' }); play('harp'); await wait(2); await fade(1, 1.6);
}

// ═════════ 三　換糧 ═════════
async function exchanged() {
  granaryYard(); setMood('dust'); const joseph = josephAt(18, -1.4), officials = people([['steward', 20, -1.6, 'linen'], ['egypt', 26, -1.5, 'linen']]), josephTag = talk('約瑟', above(joseph.p));
  const crowd = people([['egypt', 5, -1.2, 'linen'], ['egyptw', 6.4, -1.6, 'dim'], ['man', 7.8, -1, 'clay'], ['egypt', 9.2, -1.5, 'dim'], ['woman', 10.6, -1.1, 'rose'], ['egyptw', 12, -1.5, 'linen'], ['egypt', 13.4, -1.1, 'dim']], { sp: 2.6 }), crowdTag = talk('埃及眾人', above(crowd[3].p));
  joseph.face('side', true); faceEveryone(officials, 'side', true); crowd.forEach((person, index) => person.face(index % 2 ? 'glum' : 'sit')); enter(-2, 1.8, -7, 34, 3.8); await title(3); let faint = false;
  bg((async () => { await say(13, { hold: 0.6, hooks: { 1: () => play('low'), 5: () => play('low') } }); await say(14, { hold: 0.8, hooks: { 2: () => play('star'), 6: () => play('step') } }); faint = true; })());
  const purses = [3, 7.6, 12.2, 16].map((x, index) => new Actor('pouch', x, 1.4 + (index % 2) * 0.7, { scale: 0.94 }));
  await gather(purses, '把糴糧的銀子收在一起', purse => { play('star'); bg(fly(purse, () => [19.2, 1, -0.8], 1, 2).then(() => { purse.p.set(19 + R() * 1.2, 0.75, -0.6 + R() * 0.4); })); }, 1.3);
  await until(() => faint); look(12, [6.8, 10.8, 7.8], { turn: 'side' });
  await say(15, { hold: 0.8, hooks: { 0: () => { purses.forEach(purse => { purse.p.y = -20; }); play('low'); }, 2: () => { faceEveryone(crowd, 'side'); showName(crowdTag); }, 5: () => play('low'), 7: () => { faceEveryone(crowd, 'bow'); play('heart'); } } });
  await say(16, { hold: 0.7, hooks: { 0: () => { showName(josephTag); faceEveryone(crowd, 'side'); } } });
  const livestock = Array.from({ length: 9 }, (_, index) => new Beast(['ox', 'sheep', 'donkey', 'horse', 'goat', 'sheeps'][index % 6], -14 - index * 1.8, index % 2 ? 2.6 : -2.8, { s: 0.88, sp: 4 })); driveHerd(livestock, 5.6, { spacing: 1.8 });
  await say(17, { hold: 1.2, hooks: { 0: () => { play('sheep'); play('step'); }, 2: () => { crowd.forEach((person, index) => later(index * 0.12, () => carry('sack:1', person, 0.4, 0.5, { scale: 0.4, sink: 0 }))); play('chime'); }, 6: () => play('breath') } }); await fade(1, 1.2);
  // 第二年
  granaryYard({ ...EVEN }, { sun: [-0.26, 0.08] }); setMood('grief'); const governor = josephAt(18, -1.4), governorTag = talk('約瑟', above(governor.p)), hungryCrowd = people([['egypt', 5, -1.2, 'dim'], ['egyptw', 6.4, -1.6, 'dim'], ['man', 7.8, -1, 'dim'], ['egypt', 9.2, -1.5, 'dim'], ['woman', 10.6, -1.1, 'dim'], ['egyptw', 12, -1.5, 'dim'], ['egypt', 13.4, -1.1, 'dim']]);
  governor.face('side', true); faceEveryone(hungryCrowd, 'side'); enter(2.6, 1.8, -6, 34, 3.6); look(12, [6.6, 10.6, 7.8], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await say(18, { hold: 0.9, hooks: { 0: () => play('low'), 4: () => play('breath'), 6: () => faceEveryone(hungryCrowd, 'glum'), 9: () => play('low'), 11: () => play('low') } });
  await say(19, { hold: 2, hooks: { 0: () => { faceEveryone(hungryCrowd, 'bow'); play('heart'); }, 3: () => play('low'), 6: () => { faceEveryone(hungryCrowd, 'side'); play('chime'); }, 7: () => { showName(governorTag); play('breath'); } } }); await fade(1, 1.6);
}

// ═════════ 四　種子 ═════════
async function seedForTheLand() {
  field({ ...DROUGHT_DAY }, { x0: -34, w: 112, hill: 0.3, n: 140, fl: 0, cr: 0, sun: [-0.1, 0.28] }); setMood('dust'); for (let index = 0; index < 22; index++) new Actor('veg:broom:' + (1 + index % 3), -6 + index * 1.9, -5.4 - (index % 2), { scale: 0.62 });
  const joseph = josephAt(4, -1.2), scribe = people([['steward', 2.6, -1.5, 'linen']])[0], josephTag = talk('約瑟', above(joseph.p)), farmers = people([['egypt', 8, -1.3, 'linen'], ['egyptw', 11, -1.6, 'linen'], ['egypt', 14.4, -1.2, 'dim'], ['egyptw', 18, -1.6, 'linen'], ['egypt', 21.4, -1.3, 'linen'], ['sage', 27, -1.6, 'linen']], { sp: 2.4 }), priestTag = talk('祭司', above(farmers[5].p));
  joseph.face('side'); scribe.face('side'); faceEveryone(farmers, 'glum'); enter(-3, 1.8, -7, 36, 3.8); await title(4); await toMarker(1.4, 1.8, '走到約瑟身邊'); look(9, [6.6, 10.6, 7.8], { turn: 'side' });
  await say(20, { hold: 0.7, hooks: { 1: () => showName(josephTag), 4: () => play('low'), 7: () => play('low') } });
  await say(21, { hold: 0.7, hooks: { 2: () => { farmers.slice(0, 3).forEach((farmer, index) => bg(walkTo(farmer, 7 + index * 2.4, farmer.p.z, true))); play('step'); } } });
  bg(rig.target.pan(24, 2)); await say(22, { hold: 0.8, hooks: { 0: () => { showName(priestTag, 2.6); farmers[5].face('down'); }, 5: () => play('breath') } }); bg(rig.target.pan(9, 2));
  await say(23, { hold: 0.8, hooks: { 0: () => { showName(josephTag); farmers.slice(0, 5).forEach(farmer => farmer.face('side', true)); }, 5: () => play('chime') } });
  // 一起撒種，地又發綠
  release(1, [6.6, 10.4, 7.8]); farmers.slice(0, 5).forEach((farmer, index) => bg(walkTo(farmer, 8 + index * 3.6, farmer.p.z))); const rows = [7, 11.4, 15.8, 20.2, 24.6].map((x, index) => ({ p: { x, y: 0.75, z: 1.3 + (index % 2) * 0.6 }, crop: Array.from({ length: 7 }, (_, column) => new Actor('wheat:' + (1 + (column + index) % 4), x - 1.8 + column * 0.62, -2.9 - (column % 2) * 0.6, { scale: 0.62, birth: 0.001, edge: '#d8f0a0', sway: 0.12 })) }));
  rows.forEach(row => new Actor('sack:2', row.p.x, row.p.z - 0.5, { scale: 0.6 })); let taught = false; bg(say(24, { hold: 0.8, hooks: { 1: () => { bg(tally('納給法老', 0, 5, '分之一', 0.8)); }, 3: () => play('chime'), 5: () => play('heart') } }).then(() => taught = true));
  await gather(rows, '和他們一起撒種', row => { play('chime'); P().burst(30, (index, random) => ({ x: row.p.x, y: 1.6, z: row.p.z - 0.6, vx: (random() - 0.5) * 3, vy: 1.4 + random(), vz: -2 - random() * 1.6, g: 4, life: 1.2, size: 0.05, color: '#f0c040', bright: 1.1 })); later(0.7, () => row.crop.forEach((stalk, index) => later(index * 0.06, () => bg(stalk.birth(0.9))))); }, 1.35);
  await until(() => taught); age(); bg(tweenEnv({ ...GREEN_DAY }, 4)); setMood('life'); look(me.p.x - 6, [7.4, 12, 8.4], { dist: 24, turn: 'side', flip: true, up: [3.4, 3] });
  await say(25, { hold: 1.2, hooks: { 0: () => { faceEveryone(farmers, 'down'); play('heart'); }, 1: () => petals(30, 16, 24, ['#d8f0a0', '#ffe08a']), 2: () => play('chime') } });
  await say(26, { hold: 2, hooks: { 2: () => play('breath'), 4: () => play('chime') } }); await fade(1, 1.6);
}

// ═════════ 五　起誓 ═════════
async function theOath() {
  field({ ...GREEN_DAY }, { x0: -34, w: 116, hill: 0.3, n: 1100, fl: 0.3, cr: 0.1, sun: [-0.2, 0.26] }); plant([[-9, -5.4, 'fig'], [14, -6, 'olive'], [33, -5.6, 'olive'], [-14, 5.8, 'bush:3'], [38, 5.8, 'bush:2']]); setMood('life');
  const newTents = [3, 9.4, 15.8, 22.2, 28.6].map((x, index) => new Actor('tent:' + (1 + index % 3), x, -4 - (index % 2) * 0.5, { scale: 1.04, birth: index ? 0.001 : 1, edge: '#ffe9b0' })), families = [[5, 'woman', 'rose', 1], [6, 'boy', 'sky', 0.6], [11, 'man', 'clay', 1], [12, 'girl', 'sun', 0.7], [13, 'boy', 'moss', 0.5], [17.4, 'woman', 'lilac', 1], [18.4, 'boy', 'plum', 0.62], [19.4, 'boy', 'teal', 0.5], [24, 'elder', 'dim', 1], [25, 'girl', 'rose', 0.66], [30, 'man', 'ochre', 1], [31, 'boy', 'wool', 0.56]].map(([x, kind, garb, size]) => { const person = people([[kind, x, -1.2 - R() * 0.5, garb, size, { birth: x > 7 ? 0.001 : 1 }]])[0]; person.face('down'); return person; });
  for (let index = 0; index < 8; index++) new Beast(['sheep', 'sheeps', 'goat'][index % 3], index * 4, 3, { s: 0.84, flip: index % 3 === 0 }); enter(-2, 1.8, -7, 40, 4.2); await title(5); let settled = false;
  onUpdate(() => { newTents.forEach(tent => { if (!tent.grown && me.p.x > tent.p.x - 5) { tent.grown = true; if (tent.u.uBirth.value < 0.5) { bg(tent.birth(0.9)); play('pop'); } } }); families.forEach(person => { if (!person.grown && me.p.x > person.p.x - 4) { person.grown = true; if (person.a.u.uBirth.value < 0.5) bg(person.a.birth(0.7)); } }); });
  bg((async () => { await say(27, { hold: 0.7, hooks: { 0: () => play('chime'), 4: () => play('rise') } }); await say(28, { hold: 1, hooks: { 1: () => bg(tally('住在埃及', 0, 17, '年', 1.4)), 3: () => { bg(tally('雅各', 130, 147, '歲', 1.4)); play('breath'); } } }); settled = true; })());
  await toMarker(27, 1.8, '走過歌珊地，看他們生養眾多'); await until(() => settled); input.lock = true; age(); await fade(1, 1.6);
  // 床前的誓言
  tentroom({ hemiI: 0.8, keyI: 0.7 }, { warmK: 22, glowAt: 8 }); setMood('still'); new Actor('bed', 11.6, -2.4, { scale: 1.24 }); const israel = israelAt(9.8, -1.3), joseph = josephAt(3, -1.1), israelTag = talk('以色列', above(israel.p, 2.5)), josephTag = talk('約瑟', above(joseph.p)); israel.face('sit'); joseph.face('side'); enter(1, 1.8, -5, 22, 3.2); look(8.6, [5.2, 8.4, 7], { d: 0.1, turn: 'side' }); await fade(0, 1.6); bg(walkTo(joseph, 8, -1));
  await say(29, { hold: 1, hooks: { 0: () => { showName(israelTag); play('low'); }, 1: () => { showName(josephTag); play('step'); }, 4: () => { joseph.face('sit'); play('breath'); }, 6: () => play('heart'), 7: () => play('low') } });
  const height = skyHeight(5.4, 4.2), homeLand = figure('cave', 6.4, height, -3, { k: 0.4, color: '#e8d8b8' });
  await say(30, { hold: 1.2, hooks: { 0: () => play('breath'), 2: () => bg(homeLand.form(1.6)), 5: () => { showName(josephTag); play('heart'); }, 6: () => bg(homeLand.fade(1.6)) } });
  const presenceLight = presence(11, -2.4, 0.4, 8);
  await say(31, { hold: 2.8, hooks: { 0: () => showName(israelTag), 2: () => { joseph.face('bow'); play('thud'); }, 3: () => { israel.p.x = 10.6; israel.face('bow'); play('light'); bg(presenceLight.to(1, 2)); }, 5: () => { play('chime'); petals(20, 10, 7, ['#ffe9b0', '#fff6d8']); } } }); await fade(1, 2);
}

export const SCENES = [fiveBrothers, hundredThirtyYears, exchanged, seedForTheLand, theOath];
