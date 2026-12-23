// 創世記第四十三章：五幕。糧食吃盡了 → 土產 → 領到屋裡 → 頂小的兄弟 → 坐席
import { Actor, MORN, NILE, P, P2, R, above, bg, carry, dustUp, enter, fade, fly, gather, glint, later, look, memphis, people, petals, play, presence, release, rig, say, setMood, sunOn, talk, tally, title, toMarker, tween, tweenEnv, until, vanish, wait } from './kit.js';
import { benjaminAt, BROTHERS, brotherLine, canaanCamp, donkeyTrain, driveHerd, faceEveryone, israelAt, josephAt, josephHouse, NIGHT_HALL, showName, tremble, walkEveryone, walkTo } from './egypt.js';

// ═════════ 一　糧食吃盡了 ═════════
async function foodIsGone() {
  canaanCamp(); setMood('dust');
  const israel = israelAt(4, -1.2), benjamin = benjaminAt(2.6, -0.7), brothers = brotherLine(7, { except: ['simeon'], spacing: 1.25 }), israelTag = talk('以色列', above(israel.p)), judahTag = talk('猶大', above(brothers.judah.p));
  const family = people([['woman', 19, -1.4, 'rose'], ['girl', 20.2, -0.9, 'sun', 0.74], ['boy', 21.2, -1.1, 'sky', 0.66]]);
  israel.face('side'); benjamin.face('side'); faceEveryone(brothers, 'side', true); faceEveryone(family, 'glum');
  [[5.4, 1.9], [9.8, 2.6], [14, 1.8]].forEach(([x, z]) => new Actor('basket', x, z, { scale: 0.7 }));
  enter(-3, 1.7, -7, 28, 3.8); await title(1);
  const jars = [1.6, 7.4, 12, 17].map((x, index) => new Actor('jar', x, 1.2 + (index % 2) * 0.8, { scale: 0.8 }));
  let hungry = false; bg((async () => { await say(1, { hold: 0.6, hooks: { 0: () => play('low') } }); await say(2, { to: 1, hold: 0.6, keep: true, hooks: { 0: () => play('low') } }); hungry = true; })());
  await gather(jars, '看看各人的糧食還剩多少', jar => { play('thud'); dustUp(jar.p.x, jar.p.z, 8); bg(tween(0.4, t => jar.mesh.rotation.z = -1.35 * t)); }, 1.3); await until(() => hungry);
  look(8, [6.2, 9.8, 7.6], { turn: 'side', flip: true });
  await say(2, { from: 2, hold: 0.8, hooks: { 2: () => showName(israelTag), 4: () => play('low') } });
  bg(walkTo(brothers.judah, 6, -0.9, true));
  await say(3, { hold: 0.8, hooks: { 0: () => showName(judahTag), 3: () => play('low'), 5: () => benjamin.face('down') } });
  await say(4, { hold: 0.6, hooks: { 0: () => play('chime') } });
  await say(5, { hold: 0.8, hooks: { 0: () => play('low'), 2: () => faceEveryone(brothers, 'glum') } });
  await say(6, { hold: 0.8, hooks: { 0: () => { showName(israelTag); israel.face('glum'); play('heart'); }, 3: () => israel.face('side') } });
  await say(7, { hold: 0.8, hooks: { 0: () => faceEveryone(brothers, 'side', true), 4: () => play('breath'), 8: () => tremble(brothers) } });
  await say(8, { hold: 0.8, hooks: { 0: () => showName(judahTag), 5: () => { bg(rig.target.pan(12.6, 2)); faceEveryone(family, 'down'); play('heart'); }, 8: () => bg(rig.target.pan(8, 2)) } });
  await say(9, { hold: 1, hooks: { 0: () => { brothers.judah.face('down'); play('thud'); }, 2: () => play('low'), 5: () => { brothers.judah.face('bow'); play('heart'); } } });
  await say(10, { hold: 1.6, hooks: { 0: () => brothers.judah.face('side', true), 2: () => { israel.face('up'); play('breath'); } } });
  await fade(1, 1.6);
}

// ═════════ 二　土產 ═════════
async function bestOfTheLand() {
  canaanCamp({ ...MORN }, { sun: [0.24, 0.12] }); setMood('hold');
  const israel = israelAt(4, -1.2), benjamin = benjaminAt(5.4, -0.8), brothers = brotherLine(8, { except: ['simeon'], spacing: 1.2, speed: 3 }), donkeys = donkeyTrain(4, 21, { z: -3 }), israelTag = talk('以色列', above(israel.p));
  israel.face('side'); benjamin.face('side'); faceEveryone(brothers, 'side', true);
  enter(-3, 1.7, -7, 32, 3.8); await title(2); await toMarker(1.6, 1.7, '走到以色列身邊'); look(6.4, [6, 9.4, 7.4], { turn: 'side' });
  await say(11, { to: 3, hold: 0.6, keep: true, hooks: { 0: () => showName(israelTag), 2: () => play('breath') } });
  release(1, [6.4, 10, 7.6]);
  const gifts = [['乳香', 'pot', 4.4, '#f4e8c0'], ['蜂蜜', 'jar', 8, '#f0b840'], ['香料', 'bowl', 11.6, '#e88c50'], ['沒藥', 'pot', 15.2, '#c87c58'], ['榧子', 'basket', 18.8, '#b0c868'], ['杏仁', 'basket', 22.4, '#f0d8a8']]
    .map(([name, artName, x, colour], index) => { const gift = new Actor(artName, x, 1.3 + (index % 2) * 0.8, { scale: 0.76 }); return Object.assign(gift, { colour, tag: talk(name, view => view.set(x, 3, 1)) }); });
  let listed = false; bg(say(11, { from: 4, hold: 1, hooks: { 4: () => play('chime'), 12: () => play('pop') } }).then(() => listed = true));
  await gather(gifts, '把最好的土產收在器具裡', gift => { showName(gift.tag, 2.6); play('chime'); P().burst(22, (index, random) => ({ x: gift.p.x, y: 1.4, z: gift.p.z, vx: (random() - 0.5) * 1.8, vy: 1 + random() * 1.4, life: 1.6, size: 0.06, color: gift.colour, bright: 1.2 })); bg(fly(gift, () => [donkeys[1].p.x, 2, -2.6], 1.1, 2).then(() => { gift.p.y = -20; donkeys.forEach(donkey => donkey.loadSack()); })); }, 1.3);
  await until(() => listed); look(18, [6.2, 9.8, 7.6], { turn: 'side', flip: true }); bg(walkTo(israel, 14, -1.1)); bg(walkTo(benjamin, 15.6, -0.8)); bg(walkEveryone(brothers, 17, { spacing: 1.2, faceLeft: true }));
  const purses = [17.6, 20, 22.4].map(x => new Actor('pouch', x, 0.5, { scale: 0.9, birth: 0.001, edge: '#e8f0ff' }));
  await say(12, { hold: 0.9, hooks: { 1: () => purses.forEach((purse, index) => later(index * 0.2, () => { bg(purse.birth(0.6)); play('star'); })), 5: () => play('breath') } });
  await say(13, { hold: 0.9, hooks: { 0: () => { benjamin.face('down'); play('heart'); }, 1: () => play('step') } });
  const presenceLight = presence(14.6, -2.6, 0.5, 9); setMood('light');
  await say(14, { hold: 1.8, hooks: { 0: () => { israel.face('pray'); play('light'); bg(presenceLight.to(1.1, 2)); }, 3: () => petals(20, 15, 10, ['#ffe9b0', '#fff6d8']), 5: () => { israel.face('glum'); play('low'); }, 6: () => { bg(presenceLight.to(0.5, 2)); play('heart'); } } });
  purses.forEach(purse => { purse.p.y = -20; }); driveHerd(donkeys, 46); [benjamin, ...brothers].forEach((person, index) => later(index * 0.12, () => bg(walkTo(person, 42 + index * 1.2)))); israel.face('side'); play('step');
  await wait(2.6); await fade(1, 1.8);
}

// ═════════ 三　領到屋裡 ═════════
async function broughtInside() {
  memphis({ ...NILE }); sunOn(-0.3, P2() ? 0.27 : 0.2); setMood('city');
  const joseph = josephAt(25.4, -1.6), steward = people([['steward', 22.8, -1.3, 'linen']], { sp: 2.8 })[0], brothers = brotherLine(3, { except: ['simeon'], spacing: 1.15, speed: 3.6 }), benjamin = benjaminAt(14.4, -0.7), donkeys = donkeyTrain(3, -4, { z: -2.8, loaded: true });
  const josephTag = talk('約瑟', above(joseph.p)), stewardTag = talk('家宰', above(steward.p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4));
  joseph.face('side', true); steward.face('side', true); faceEveryone(brothers, 'side'); benjamin.face('side');
  enter(0, 1.8, -6, 36, 3.8); await title(3); bg(walkEveryone(brothers, 9, { spacing: 1.1 })); bg(walkTo(benjamin, 19.4, -0.8)); driveHerd(donkeys, 1.4);
  let presented = false; bg(say(15, { hold: 0.8, hooks: { 1: () => play('step'), 4: () => showName(benjaminTag), 6: () => showName(josephTag) } }).then(() => presented = true));
  await toMarker(15, 1.8, '和他們一起站在約瑟面前'); await until(() => presented && !brothers[8].to); look(19, [6.8, 10.8, 8], { turn: 'side' });
  await say(16, { hold: 0.8, hooks: { 0: () => { play('heart'); joseph.face('side', true); }, 2: () => { showName(stewardTag); steward.face('side'); }, 5: () => play('chime') } });
  bg(walkTo(joseph, 24, -4.4)); later(1.6, () => bg(vanish(joseph, 0.6))); steward.face('side', true);
  await say(17, { hold: 0.8, hooks: { 1: () => { bg(walkTo(steward, 22, -1.8, true)); bg(walkEveryone(brothers, 11.4, { spacing: 1.1 })); play('step'); } } });
  await say(18, { hold: 1, hooks: { 2: () => { tremble([...brothers, benjamin]); play('heart'); }, 4: () => faceEveryone(brothers, 'glum'), 8: () => play('low'), 10: () => { tremble(brothers); play('low'); } } });
  bg(walkTo(brothers.judah, 20.6, -1)); bg(rig.target.pan(18, 2));
  await say(19, { hold: 0.7, hooks: { 0: () => play('step') } });
  await say(20, { hold: 0.7, hooks: { 1: () => faceEveryone(brothers, 'side'), 2: () => play('breath') } });
  const purse = new Actor('pouch', 20.4, 0.2, { scale: 0.96, birth: 0.001, edge: '#e8f0ff' });
  await say(21, { hold: 0.7, hooks: { 4: () => { bg(purse.birth(0.7)); play('star'); glint(20.4, 1.4, 0.4, '#e8f0ff', 14); }, 7: () => play('breath') } });
  await say(22, { hold: 0.8, hooks: { 2: () => play('low') } });
  const simeon = people([['simeon', 26.6, -1.4, 'clay', 1, { birth: 0.001 }]], { sp: 2.8 })[0], simeonTag = talk('西緬', above(simeon.p));
  await say(23, { hold: 1.4, hooks: { 0: () => { showName(stewardTag); steward.face('side', true); }, 2: () => play('heart'), 3: () => { play('light'); petals(20, 18, 14, ['#ffe9b0', '#fff6d8']); }, 9: () => { bg(simeon.a.birth(0.6)); bg(walkTo(simeon, 19, -0.9, true)); showName(simeonTag, 2.6); play('chime'); faceEveryone(brothers, 'side'); } } });
  await until(() => !simeon.to); await fade(1, 1.4);
  // 約瑟的屋裡：水、草料、禮物
  josephHouse(); setMood('life');
  const guests = brotherLine(8, { spacing: 1.3 }), youngest = benjaminAt(21.4, -0.7), houseSteward = people([['steward', 24.6, -1.2, 'linen']], { sp: 2.8 })[0];
  guests.forEach((guest, index) => guest.face('sit', index > 5)); youngest.face('sit', true); houseSteward.face('side', true);
  const basins = [9.4, 13.4, 17.4].map((x, index) => new Actor('bowl', x, 1.5 + (index % 2) * 0.6, { scale: 0.86 })), hay = new Actor('sheaf', 23.4, 1.4, { scale: 0.74 });
  enter(3, 1.7, -6, 32, 3.8); await fade(0, 1.4); let served = false; bg(say(24, { hold: 0.8, hooks: { 0: () => play('step'), 2: () => play('splash') } }).then(() => served = true));
  await gather([...basins, hay], '拿水給他們洗腳，拿草料餵驢', item => { if (item === hay) { play('pop'); bg(fly(hay, () => [houseSteward.p.x + 0.4, 1.4, houseSteward.p.z + 0.1], 0.8).then(() => { hay.p.y = -20; carry('sheaf', houseSteward, 0.4, 0.6, { scale: 0.44, sink: 0 }); bg(walkTo(houseSteward, 38)); play('step'); })); return; } play('splash'); const guest = guests.reduce((nearest, person) => Math.abs(person.p.x - item.p.x) < Math.abs(nearest.p.x - item.p.x) ? person : nearest); bg(fly(item, () => [guest.p.x, 0.8, -0.3], 0.7, 0.6)); guest.face('down'); P().burst(14, (index, random) => ({ x: item.p.x, y: 1.2, z: item.p.z, vx: random() - 0.5, vy: 1 + random(), g: 4, life: 0.9, size: 0.05, color: '#a8dcff', bright: 1.2 })); }, 1.3);
  await until(() => served); look(14, [6.6, 10.4, 7.8], { turn: 'side', flip: true }); const table = ['pot', 'jar', 'bowl', 'pot', 'basket', 'basket'].map((artName, index) => new Actor(artName, 11 + index * 1.2, 0.3, { scale: 0.6, birth: 0.001 })); faceEveryone(guests, 'side');
  await say(25, { hold: 1.8, hooks: { 0: () => table.forEach((gift, index) => later(index * 0.15, () => { bg(gift.birth(0.5)); play('pop'); })), 1: () => play('breath') } });
  await fade(1, 1.6);
}

// ═════════ 四　頂小的兄弟 ═════════
async function youngestBrother() {
  const house = josephHouse(); setMood('hold');
  const brothers = brotherLine(4.6, { spacing: 1.15 }), benjamin = benjaminAt(16.8, -0.7), joseph = josephAt(26, -1.2), josephTag = talk('約瑟', above(joseph.p)), brothersTag = talk('弟兄們', above(brothers[5].p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4));
  faceEveryone(brothers, 'side'); benjamin.face('side'); joseph.face('side', true);
  ['pot', 'jar', 'bowl', 'basket'].forEach((artName, index) => new Actor(artName, 15 + index * 1.1, 0.5, { scale: 0.6 }));
  enter(0, 1.8, -6, 36, 3.8); await title(4); bg(walkTo(joseph, 20.6, -1.2, true));
  let greeted = false; bg(say(26, { hold: 0.9, hooks: { 0: () => { showName(josephTag); play('step'); }, 1: () => play('chime'), 4: () => { faceEveryone([...brothers, benjamin], 'bow'); play('thud'); } } }).then(() => greeted = true));
  await toMarker(9, 1.8, '走到弟兄們身邊'); await until(() => greeted); look(15, [6.8, 10.8, 8], { turn: 'side' });
  await say(27, { hold: 0.9, hooks: { 0: () => { showName(josephTag); faceEveryone([...brothers, benjamin], 'side'); }, 2: () => play('heart'), 5: () => play('breath') } });
  await say(28, { hold: 0.9, hooks: { 0: () => showName(brothersTag), 3: () => play('chime'), 4: () => { faceEveryone([...brothers, benjamin], 'bow'); play('thud'); } } });
  benjamin.face('side'); bg(rig.target.pan(18.4, 2)); bg(walkTo(joseph, 18.8, -1, true));
  await say(29, { hold: 1.4, hooks: { 0: () => play('breath'), 2: () => showName(benjaminTag), 4: () => showName(josephTag), 8: () => { play('light'); benjamin.face('up'); }, 9: () => { play('heart'); petals(20, 17.6, 6, ['#ffe9b0', '#fff6d8']); benjamin.face('side'); } } });
  // 進入自己的屋裡
  joseph.sp = 4.4; bg(walkTo(joseph, 32.6, -1.6)); bg(rig.target.pan(30.4, 2.6)); bg(tweenEnv({ ...NIGHT_HALL }, 2.6)); bg(tween(2.6, t => house.lit.k = 1 - 0.7 * t)); setMood('grief');
  await say(30, { hold: 2.4, hooks: { 0: () => { play('heart'); play('step'); }, 2: () => play('low'), 4: () => { joseph.face('glum'); play('low'); bg(tween(3, () => { if (R() < 0.16) P().emit({ x: joseph.p.x + (R() - 0.5) * 0.5, y: 2, z: -1.2, vy: -0.5, life: 1.6, size: 0.05, color: '#a8d4ff', bright: 1.4 }); })); } } });
  await say(31, { hold: 1.6, hooks: { 0: () => { play('splash'); joseph.face('up'); bg(tweenEnv({ hemi: '#ffeccc', key: '#ffe8b8', hemiI: 1.15, keyI: 1.3, top: '#6a4c34', mid: '#9c7a4e', bot: '#c8a46c', fog: '#b08c58' }, 3)); bg(tween(3, t => house.lit.k = 0.3 + 0.7 * t)); }, 1: () => { play('breath'); joseph.face('side', true); }, 2: () => { bg(walkTo(joseph, 26, -1.2, true)); bg(rig.target.pan(24, 2.2)); play('chime'); } } });
  await fade(1, 1.6);
}

// ═════════ 五　坐席 ═════════
async function seatedByAge() {
  josephHouse({}, { at: 14 }); setMood('life');
  [4.6, 23.8].forEach(x => new Actor('spread:1', x, -0.7, { scale: 0.72 }));
  const brothers = brotherLine(8.2, { spacing: 1.12, z: -1.7 }), benjamin = benjaminAt(19.4, -1.6), joseph = josephAt(4.6, -1.8), egyptians = people([['egypt', 22.4, -1.8, 'linen'], ['steward', 23.8, -1.6, 'linen'], ['egypt', 25.2, -1.8, 'linen']]);
  [8.8, 11.5, 14.2, 16.9, 19.6].forEach(x => new Actor('spread:1', x, -0.7, { scale: 0.66 }));
  const josephTag = talk('約瑟', above(joseph.p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4)), names = brothers.map((brother, index) => talk(BROTHERS[index].name, above(brother.p, 2.6 + (index % 2) * 0.75)));
  joseph.face('down'); faceEveryone(egyptians, 'down'); faceEveryone([...brothers, benjamin], 'glum'); enter(0, 1.9, -6, 32, 3.8); await title(5);
  let laid = false; bg(say(32, { hold: 0.8, hooks: { 0: () => { showName(josephTag); play('chime'); }, 2: () => play('chime'), 5: () => play('chime'), 6: () => play('low') } }).then(() => laid = true));
  await toMarker(12, 2, '走到席旁'); await until(() => laid); look(14, [7, 11, 8], { turn: 'up' });
  await say(33, { hold: 1.2, hooks: { 1: () => faceEveryone([...brothers, benjamin], 'down'), 2: () => names.forEach((name, index) => later(index * 0.34, () => { showName(name, 3.4); play('star'); })), 4: () => { tremble([...brothers], 0.04); brothers.forEach((brother, index) => brother.face('side', index % 2 > 0)); play('breath'); } } });
  const portions = Array.from({ length: 5 }, (_, index) => new Actor('meal', 18.4 + (index % 3) * 0.8, 0.5 + Math.floor(index / 3) * 0.7, { scale: 0.5, birth: 0.001, edge: '#ffe8a0' }));
  release(0.2, [7, 11, 8]); const plates = [6.2, 10, 14, 18].map((x, index) => new Actor('bowl', x, 1.7 + (index % 2) * 0.5, { scale: 0.8 }));
  let shared = false; bg(say(34, { to: 2, hold: 0.6, keep: true, hooks: { 0: () => { showName(josephTag); play('heart'); } } }).then(() => shared = true));
  await gather(plates, '幫約瑟把食物分給他們', plate => { play('chime'); const receiver = [...brothers, benjamin].reduce((nearest, person) => Math.abs(person.p.x - plate.p.x) < Math.abs(nearest.p.x - plate.p.x) ? person : nearest); bg(fly(plate, () => [receiver.p.x, 1.7, -0.6], 0.8, 1)); receiver.face('down'); }, 1.3);
  await until(() => shared); look(15.4, [6.8, 10.8, 8], { turn: 'side' });
  await say(34, { from: 3, hold: 2.6, hooks: { 3: () => { showName(benjaminTag, 2.6); portions.forEach((portion, index) => later(index * 0.25, () => { bg(portion.birth(0.5)); play('pop'); })); }, 4: () => bg(tally('便雅憫', 1, 5, '倍', 1.2)), 5: () => { play('harp'); faceEveryone([...brothers, benjamin], 'down'); joseph.face('down'); petals(40, 14, 24, ['#ffe08a', '#ffc6d4', '#d8f0a0']); }, 6: () => play('harp') } });
  await fade(1, 2);
}

export const SCENES = [foodIsGone, bestOfTheLand, broughtInside, youngestBrother, seatedByAge];
