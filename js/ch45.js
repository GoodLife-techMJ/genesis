// 創世記第四十五章：五幕。相認 → 保全生命 → 不要耽延 → 車輛 → 甦醒了
import { Actor, EVEN, MORN, NIGHT2, NILE, P, P2, R, above, age, bg, cart, enter, fade, figure, fly, gather, later, look, memphis, people, petals, play, presence, release, rig, say, setMood, sunOn, sunTo, talk, tally, title, toMarker, tween, tweenEnv, until, wait } from './kit.js';
import { benjaminAt, brotherLine, canaanCamp, donkeyTrain, driveHerd, faceEveryone, GREEN_DAY, israelAt, josephAt, josephHouse, NIGHT_HALL, portraitScale, showName, skyHeight, throneHall, tremble, walkEveryone, walkTo } from './egypt.js';

const DAYLIGHT_HALL = { hemi: '#ffeccc', key: '#ffe8b8', hemiI: 1.15, keyI: 1.3, top: '#6a4c34', mid: '#9c7a4e', bot: '#c8a46c', fog: '#b08c58' };
const tears = (person, seconds = 3) => bg(tween(seconds, () => { if (R() < 0.18) P().emit({ x: person.p.x + (R() - 0.5) * 0.5, y: 2, z: person.p.z + 0.3, vy: -0.5, life: 1.6, size: 0.05, color: '#a8d4ff', bright: 1.4 }); }));

// ═════════ 一　相認 ═════════
async function madeKnown() {
  const house = josephHouse({ ...NIGHT_HALL, hemiI: 0.9, keyI: 0.9 }); house.lit.k = 0.7; setMood('hold');
  const joseph = josephAt(15, -1.2), brothers = brotherLine(1.4, { spacing: 1.05 }), benjamin = benjaminAt(12.8, -0.8), attendants = people([['steward', 17.4, -1.5, 'linen'], ['interp', 18.8, -1.2, 'linen'], ['egypt', 20.2, -1.6, 'linen'], ['egyptw', 21.6, -1.3, 'linen']], { sp: 3.4 }), josephTag = talk('約瑟', above(joseph.p));
  joseph.face('glum'); faceEveryone([...brothers, benjamin], 'side'); faceEveryone(attendants, 'side', true);
  enter(9, 1.8, -5, 34, 3.8); await title(1); look(13.6, [6.2, 9.8, 7.6], { turn: 'side' });
  await say(1, { to: 4, hold: 0.8, hooks: { 0: () => { showName(josephTag); play('heart'); }, 2: () => { tremble([joseph]); play('breath'); }, 4: () => { joseph.face('down'); play('thud'); attendants.forEach((person, index) => later(index * 0.14, () => bg(walkTo(person, 40 + index)))); play('step'); } } });
  release(0, [6.4, 10, 7.8]); let alone = false; bg(say(1, { from: 5, hold: 0.8, hooks: { 5: () => play('low'), 7: () => play('breath') } }).then(() => alone = true));
  await toMarker(3.6, 2.6, '退到柱子旁邊去', { color: '#ffd8a0' }); await until(() => alone); look(10.4, [6.8, 10.4, 7.8], { turn: 'side' });
  await say(2, { hold: 1.4, hooks: { 0: () => { joseph.face('glum'); tears(joseph, 4); play('heart'); play('low'); }, 1: () => { bg(rig.target.pan(12.4, 2)); }, 3: () => play('breath') } });
  bg(rig.target.pan(10.4, 1.6)); bg(tweenEnv({ ...DAYLIGHT_HALL }, 5)); bg(tween(4, t => house.lit.k = 0.7 + 0.4 * t));
  await say(3, { hold: 1.8, hooks: { 0: () => joseph.face('side', true), 1: () => { play('light'); play('chime'); showName(josephTag, 3); petals(26, 14, 8, ['#ffe9b0', '#fff6d8']); setMood('light'); }, 2: () => play('heart'), 3: () => { faceEveryone([...brothers, benjamin], 'glum'); tremble([...brothers, benjamin]); play('low'); } } });
  await say(4, { hold: 2.4, hooks: { 2: () => play('breath'), 3: () => { brothers.forEach((brother, index) => { brother.rest = ['side', false]; bg(brother.go(3.4 + index * 0.98, brother.p.z)); }); bg(walkTo(benjamin, 13.8, -0.8)); play('step'); }, 5: () => { play('heart'); showName(josephTag, 2.6); }, 6: () => { faceEveryone(brothers, 'glum'); play('low'); } } });
  await fade(1, 1.6);
}

// ═════════ 二　保全生命 ═════════
async function toPreserveLife() {
  josephHouse(); setMood('light');
  const joseph = josephAt(14, -1.2), brothers = brotherLine(2.4, { spacing: 1.02 }), benjamin = benjaminAt(16, -0.8), josephTag = talk('約瑟', above(joseph.p)), presenceLight = presence(14, -2.6, 0.45, 9); presenceLight.k = 0.3;
  joseph.face('side', true); faceEveryone(brothers, 'glum'); benjamin.face('side', true);
  enter(5, 1.8, -4, 30, 3.6); await title(2); await toMarker(9.4, 1.8, '走到約瑟面前'); look(12, [6.2, 9.8, 8], { turn: 'side', up: [3.4, 3] });
  bg(tweenEnv({ hemiI: 0.85, keyI: 0.8 }, 3)); const scale = portraitScale(), height = skyHeight(6.4, 4.6), camels = figure('beast:camel', 12 - 3 * scale, height, -2.8, { k: 0.8, color: '#e0c8a0' }), coat = figure('robe:coat', 12 + 0.2 * scale, height + 0.5, -2.7, { k: 0.8, color: '#ffffff' }), granary = figure('granary:2', 12 + 3.6 * scale, height, -2.9, { k: 0.56, color: '#ffe2a0' });
  await say(5, { hold: 1.4, hooks: { 0: () => showName(josephTag), 2: () => { bg(camels.form(1.4)); bg(coat.form(1.4)); play('low'); }, 3: () => faceEveryone(brothers, 'down'), 4: () => { play('light'); bg(presenceLight.to(1.2, 1.6)); joseph.face('up'); }, 6: () => { bg(granary.form(1.4)); play('chime'); } } });
  bg(camels.fade(1)); bg(coat.fade(1)); joseph.face('side', true);
  await say(6, { hold: 1, hooks: { 1: () => bg(tally('饑荒', 0, 2, '年', 0.8)), 2: () => { bg(tally('還有', 0, 5, '年', 1)); play('low'); }, 3: () => play('low') } }); age();
  const seedlings = Array.from({ length: 15 }, (_, index) => new Actor('wheat:' + (1 + index % 4), 3 + index * 1.1, 0.7 + (index % 2) * 0.3, { scale: 0.3, birth: 0.001, edge: '#ffe9a0', sway: 0.1 }));
  await say(7, { hold: 1.6, hooks: { 0: () => { play('light'); bg(presenceLight.to(1.3, 1)); }, 3: () => { seedlings.forEach((seedling, index) => later(index * 0.1, () => { bg(seedling.birth(0.8)); if (index % 3 === 0) play('star'); })); }, 4: () => play('rise'), 5: () => { play('heart'); faceEveryone(brothers, 'side'); petals(30, 10, 16, ['#ffe9b0', '#d8f0a0']); } } });
  await say(8, { hold: 2.4, hooks: { 1: () => play('breath'), 3: () => { play('light'); joseph.face('up'); bg(presenceLight.to(1.5, 1)); }, 4: () => joseph.face('side', true), 7: () => { play('chime'); bg(granary.fade(1.6)); } } });
  await fade(1, 1.6);
}

// ═════════ 三　不要耽延 ═════════
async function doNotDelay() {
  josephHouse(); setMood('life');
  const joseph = josephAt(14, -1.2), brothers = brotherLine(2, { spacing: 1.05 }), benjamin = benjaminAt(16.4, -0.9), josephTag = talk('約瑟', above(joseph.p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4));
  joseph.face('side', true); faceEveryone(brothers, 'side'); benjamin.face('side', true); enter(4, 1.8, -4, 30, 3.6); await title(3); await toMarker(8, 1.8, '走到弟兄們中間'); look(11.4, [6.2, 9.8, 8], { turn: 'side', up: [3.4, 3] });
  bg(tweenEnv({ hemiI: 0.9, keyI: 0.9 }, 2)); const scale = portraitScale(), height = skyHeight(6.2, 4.5), father = figure('human:israel:down:teal', 11.4 - 4.4 * scale, height, -2.8, { k: 1, color: '#ffe2b8' }), pasture = [['tree:palm', 0, 0.56], ['beast:sheep', 1.6, 0.8], ['beast:sheep', 3, 0.8], ['beast:ox', 4.8, 0.74]].map(([artName, offset, k]) => figure(artName, 11.4 + offset * scale, height, -2.8, { k, color: '#e4f4b0' }));
  await say(9, { hold: 0.8, hooks: { 0: () => { showName(josephTag); play('step'); }, 1: () => { bg(father.form(1.2)); play('heart'); }, 4: () => play('light'), 7: () => play('chime') } });
  await say(10, { hold: 0.9, hooks: { 1: () => pasture.forEach((shape, index) => later(index * 0.2, () => bg(shape.form(1)))), 3: () => play('chime') } });
  await say(11, { hold: 0.8, hooks: { 0: () => play('heart'), 2: () => bg(tally('還有', 0, 5, '年', 0.8)), 5: () => play('low') } }); age();
  await say(12, { hold: 0.8, hooks: { 1: () => showName(benjaminTag), 3: () => play('breath') } });
  await say(13, { hold: 1, hooks: { 3: () => play('chime'), 5: () => { [father, ...pasture].forEach(shape => bg(shape.fade(1.4))); } } });
  // 伏在兄弟的頸項上哭
  bg(tweenEnv({ ...DAYLIGHT_HALL }, 2)); setMood('light'); bg(walkTo(joseph, 15.5, -0.9)); bg(rig.target.pan(13.4, 2)); await until(() => !joseph.to);
  await say(14, { hold: 1.8, hooks: { 0: () => { joseph.face('side'); play('heart'); }, 2: () => { tears(joseph); play('low'); }, 3: () => { benjamin.face('side', true); tears(benjamin); play('heart'); } } });
  brothers.forEach((brother, index) => { brother.rest = ['side', false]; bg(brother.go(5.2 + index * 0.92, brother.p.z)); }); bg(walkTo(joseph, 14.4, -0.8, true));
  await say(15, { hold: 2.6, hooks: { 0: () => { play('heart'); play('step'); }, 1: () => { brothers.slice(5).forEach(brother => tears(brother)); tears(joseph); play('low'); }, 2: () => { brothers.forEach((brother, index) => later(index * 0.12, () => brother.face(index % 2 ? 'side' : 'down'))); play('chime'); petals(30, 11, 14, ['#ffe9b0', '#ffc6d4']); } } });
  await fade(1, 1.6);
}

// ═════════ 四　車輛 ═════════
async function wagons() {
  { const { pharaoh, pharaohTag } = throneHall(); setMood('city'); const joseph = josephAt(11, -1.1), court = people([['vizier', 20, -1.5, 'linen'], ['egypt', 21.6, -1.3, 'linen'], ['egyptw', 23.2, -1.5, 'linen']]); joseph.face('side'); faceEveryone(court, 'side', true);
    enter(3, 1.8, -6, 30, 3.6); await title(4); await toMarker(8, 1.8, '走進法老的宮裡'); look(14, [6, 9.6, 7.6], { turn: 'side' });
    await say(16, { hold: 0.8, hooks: { 0: () => play('bird'), 3: () => play('chime'), 5: () => { faceEveryone(court, 'down'); play('harp'); petals(24, 15, 14, ['#ffe08a', '#ffc6d4']); } } });
    await say(17, { hold: 0.7, hooks: { 0: () => { showName(pharaohTag); pharaoh.face('side', true); }, 4: () => play('step') } });
    await say(18, { hold: 0.7, hooks: { 0: () => play('heart'), 3: () => play('chime') } });
    await say(19, { hold: 0.7, hooks: { 3: () => play('creak') } });
    await say(20, { hold: 1.2, hooks: { 1: () => play('breath'), 3: () => play('chime') } }); await fade(1, 1.4); }
  memphis({ ...NILE }); sunOn(-0.3, P2() ? 0.27 : 0.2); setMood('city');
  const joseph = josephAt(14.4, -1.2), brothers = brotherLine(-3, { spacing: 1.1, speed: 3 }), benjamin = benjaminAt(12.4, -0.8), carts = [cart('wagon:1', 20.6, -2.2, { flip: true }), cart('wagon:2', 30, -2.5, { flip: true })], donkeys = donkeyTrain(10, 34, { z: -1.5, spacing: 1.5, facingLeft: true }), josephTag = talk('約瑟', above(joseph.p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4));
  joseph.face('side', true); faceEveryone(brothers, 'side'); benjamin.face('side'); enter(2, 1.9, -6, 40, 4); await fade(0, 1.4);
  let commanded = false; bg(say(21, { hold: 0.7, hooks: { 0: () => play('step'), 2: () => showName(josephTag), 4: () => play('creak') } }).then(() => commanded = true));
  const provisions = [['basket', 6], ['sack:1', 11], ['jar', 16.4], ['bundle', 22]].map(([artName, x], index) => new Actor(artName, x, 1.5 + (index % 2) * 0.7, { scale: 0.8 }));
  await gather(provisions, '把路上用的食物裝上車', item => { play('pop'); const wagon = item.p.x < 18 ? carts[0] : carts[1]; bg(fly(item, () => [wagon.p.x, 2.4, wagon.p.z], 1, 1.8).then(() => { item.p.y = -20; play('thud'); })); }, 1.3);
  await until(() => commanded); look(10.6, [6.6, 10.4, 7.8], { turn: 'side', flip: true }); const garments = Array.from({ length: 5 }, (_, index) => new Actor('robe:coat', 10.6 + (index % 3) * 1.4, 0.2 + Math.floor(index / 3) * 0.7, { scale: 0.44, birth: 0.001, shadow: false }));
  await say(22, { hold: 1, hooks: { 1: () => { play('chime'); brothers.forEach((brother, index) => later(index * 0.1, () => { brother.a.u.uBirth.value = 0.5; bg(tween(0.8, t => brother.a.u.uBirth.value = 0.5 + 0.5 * t)); brother.face('down'); })); }, 2: () => showName(benjaminTag), 3: () => bg(tally('銀子', 0, 300, '', 1.2)), 4: () => garments.forEach((garment, index) => later(index * 0.2, () => { bg(garment.birth(0.5)); play('star'); })) } }); age();
  bg(rig.target.pan(38, 3)); await say(23, { hold: 1.2, hooks: { 0: () => play('step'), 1: () => { donkeys.forEach((donkey, index) => later(index * 0.12, () => { donkey.loadSack(); if (index % 3 === 0) play('pop'); })); }, 3: () => play('step') } });
  bg(rig.target.pan(13, 2.6)); garments.forEach(garment => { garment.p.y = -20; }); await wait(1.6);
  await say(24, { hold: 2.2, hooks: { 0: () => { showName(josephTag); brothers.forEach((brother, index) => later(index * 0.1, () => bg(walkTo(brother, -26 + index, brother.p.z, true)))); bg(walkTo(benjamin, -24, -0.8, true)); }, 1: () => { carts.forEach((wagon, index) => { wagon.to = -14 + index * 8; }); driveHerd(donkeys, 4, { spacing: 1.5, facingLeft: true }); play('creak'); }, 3: () => { play('heart'); joseph.face('side', true); } } });
  await fade(1, 1.8);
}

// ═════════ 五　甦醒了 ═════════
async function revived() {
  canaanCamp({ ...EVEN }, { sun: [-0.26, 0.08] }); setMood('hold');
  const israel = israelAt(4, -1.2), brothers = brotherLine(18, { spacing: 1.15, speed: 3.6 }), benjamin = benjaminAt(17, -0.8), israelTag = talk('雅各', above(israel.p)), family = people([['woman', 1, -1.7, 'rose'], ['girl', -0.2, -1, 'sun', 0.76]]);
  israel.face('sit'); faceEveryone(family, 'side'); faceEveryone([...brothers, benjamin], 'side', true); enter(-3, 1.8, -7, 36, 3.8); await title(5);
  bg(walkEveryone(brothers, 7.6, { spacing: 1.15, faceLeft: true })); bg(walkTo(benjamin, 6.2, -0.8, true)); let returned = false;
  bg(say(25, { hold: 0.7, hooks: { 0: () => play('step'), 3: () => showName(israelTag) } }).then(() => returned = true));
  await toMarker(1.6, 1.8, '走到雅各身邊', { color: '#ffd8a0' }); await until(() => returned && !brothers[9].to); look(7.4, [6, 9.6, 7.8], { turn: 'side', up: [3.3, 2.9] });
  const height = skyHeight(6.6, 4.9), josephVision = figure('human:josephr:down:fine', 7.4, height, -2.8, { k: 1.3, color: '#e4f0ff' });
  await say(26, { hold: 1.8, hooks: { 1: () => { play('chime'); israel.face('side'); }, 2: () => bg(josephVision.form(1.4)), 4: () => { israel.face('glum'); play('low'); bg(josephVision.to(0.3, 1.6)); bg(tweenEnv({ ...NIGHT2, stars: 0.3 }, 2.6)); bg(sunTo(-0.3, -0.14, 2, 0)); }, 5: () => { bg(josephVision.fade(1.2)); play('breath'); } } });
  const carts = [cart('wagon:1', 40, -2, { flip: true, sp: 4 }), cart('wagon:2', 50, -2.4, { flip: true, sp: 4 })], donkeys = donkeyTrain(5, 56, { z: -1.6, facingLeft: true, loaded: true, speed: 4 });
  await say(27, { to: 3, hold: 0.8, keep: true, hooks: { 0: () => { israel.face('side'); play('breath'); }, 2: () => play('low') } });
  bg(rig.target.pan(24, 2.6)); carts[0].to = 25; carts[1].to = 35; driveHerd(donkeys, 40, { facingLeft: true }); bg(tweenEnv({ ...MORN }, 5)); bg(sunTo(0.24, 0.12, 4, 1)); setMood('light');
  await say(27, { from: 4, hold: 2, hooks: { 4: () => play('creak'), 5: () => { play('step'); play('chime'); }, 7: () => { bg(rig.target.pan(7, 2.6)); }, 8: () => { israel.face('up'); play('heart'); play('light'); petals(36, 5, 16, ['#ffe9b0', '#fff6d8', '#d8f0a0']); } } });
  await say(28, { hold: 3.4, hooks: { 0: () => showName(israelTag, 2.4), 1: () => { play('breath'); israel.face('down'); }, 3: () => { play('chime'); israel.face('pray'); faceEveryone([...brothers, benjamin], 'down'); }, 5: () => { play('heart'); israel.face('side'); } } });
  await fade(1, 2);
}

export const SCENES = [madeKnown, toPreserveLife, doNotDelay, wagons, revived];
