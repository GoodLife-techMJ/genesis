// 創世記第四十四章：五幕。天一亮 → 追上他們 → 俯伏於地 → 猶大挨近他 → 替這童子
import { Actor, EVEN, GOLD, MORN, NIGHT2, P, P2, R, above, bg, carry, dustUp, enter, fade, field, figure, fly, gather, glint, glow, lampA, lampV, later, look, people, plant, play, presence, release, rig, say, setMood, sunTo, talk, title, toMarker, tween, tweenEnv, until, wait } from './kit.js';
import { benjaminAt, brotherLine, donkeyTrain, driveHerd, faceEveryone, granaryYard, josephAt, josephHouse, NIGHT_HALL, showName, skyHeight, tremble, walkEveryone, walkTo } from './egypt.js';

// ═════════ 一　天一亮 ═════════
async function atDawn() {
  granaryYard({ ...NIGHT2, stars: 0.6 }, { sun: null }); setMood('still');
  const steward = people([['steward', 8, -1.3, 'linen']], { sp: 2.8 })[0], joseph = josephAt(5.4, -1.3), lamps = [lampV(3.6, -2.8), lampV(18, -2.8), lampV(31, -2.8)], stewardTag = talk('家宰', above(steward.p)), josephTag = talk('約瑟', above(joseph.p)), donkeys = donkeyTrain(5, 10, { z: -2.7, spacing: 3 });
  glow(7, 3, 0, () => lamps[0].k, { k: 26, dist: 18 }); glow(20, 3, 0, () => lamps[1].k, { k: 24, dist: 18, l: lampA }); joseph.face('side'); steward.face('side', true);
  enter(-1, 1.8, -6, 34, 3.8); await title(1); await toMarker(2.8, 1.8, '走到約瑟和家宰身邊', { color: '#ffd8a0' }); look(7, [5.8, 9, 7.4], { turn: 'side' });
  await say(1, { hold: 0.7, hooks: { 0: () => { showName(josephTag); showName(stewardTag); }, 1: () => play('chime'), 5: () => play('star') } });
  const cup = new Actor('silvercup', 6.8, -0.4, { scale: 0.9, birth: 0.001, edge: '#e8f0ff' });
  await say(2, { to: 4, hold: 1, hooks: { 0: () => { bg(cup.birth(0.8)); play('star'); glint(6.8, 1.6, -0.2, '#ffffff', 20); }, 4: () => play('low') } });
  cup.p.y = -20; release(1, [6.4, 10, 7.6]); steward.follow(1.7); const carriedCup = carry('silvercup', steward, 0.44, 0.6, { scale: 0.42, sink: 0 });
  const sacks = [10.6, 15, 19.4, 23.8].map((x, index) => new Actor('sack:3', x, 1.3 + (index % 2) * 0.6, { scale: 0.86 }));
  let following = false; bg(say(2, { from: 5, hold: 0.6, hooks: { 5: () => play('step') } }).then(() => following = true));
  await gather(sacks, '和家宰一起把口袋裝好', (sack, order) => {
    const last = order === sacks.length - 1; if (last) { carriedCup.drop(); sack.setArt('sack:4'); play('star'); glint(sack.p.x, 1.6, sack.p.z, '#ffffff', 26); }
    later(last ? 1.1 : 0.2, () => { sack.setArt('sack:1'); const donkey = donkeys[order]; bg(fly(sack, () => [donkey.p.x, 1.6, donkey.p.z + 0.1], 0.8, 1.2).then(() => { sack.p.y = -20; donkey.loadSack(); play('thud'); })); });
  }, 1.3);
  await until(() => following); await wait(1.8); steward.stay(); donkeys[4].loadSack();
  bg(tweenEnv({ ...MORN }, 4)); bg(sunTo(0.26, 0.1, 4, 1)); lamps.forEach(lamp => bg(lamp.to(0, 3))); setMood('land'); look(20, [7, 11, 8], { d: 2.4, turn: 'side' });
  const brothers = brotherLine(9, { spacing: 1.2, speed: 3.2 }), benjamin = benjaminAt(7.8, -0.7); [...brothers, benjamin].forEach(person => { person.p.x -= 14; }); bg(walkEveryone(brothers, 46, { spacing: 1.2 })); bg(walkTo(benjamin, 44.6)); driveHerd(donkeys, 58);
  await say(3, { hold: 3, hooks: { 0: () => play('bird'), 1: () => play('step'), 2: () => play('step') } }); await fade(1, 1.6);
}

// ═════════ 二　追上他們 ═════════
async function overtaken() {
  field({ ...GOLD, top: '#6c9ccc' }, { x0: -34, w: 112, hill: 0.8, n: 420, fl: 0.02, cr: 0, sun: [-0.2, 0.26], path: 0.7 }); plant([[-8, -5.4, 'olive'], [12, -6, 'fig'], [30, -5.6, 'olive'], [-14, 5.8, 'bush:2'], [36, 5.8, 'rock:1', 0.6]]); setMood('land');
  const brothers = brotherLine(9.4, { spacing: 1.2, speed: 2 }), benjamin = benjaminAt(21.8, -0.8), donkeys = donkeyTrain(5, 9, { z: -2.9, spacing: 3, loaded: true }), steward = people([['steward', -9, -1.1, 'linen']], { sp: 4.6 })[0], guards = people([['egypt', -10.4, -1.4, 'linen'], ['egypt', -11.6, -1, 'linen']], { sp: 4.6 });
  const stewardTag = talk('家宰', above(steward.p)), brothersTag = talk('弟兄們', above(brothers[5].p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4)), josephVision = figure('human:josephr:side:fine', 1.6, skyHeight(6, 4.6), -2.6, { k: 1.2, color: '#c8e4ff' });
  faceEveryone([...brothers, benjamin], 'side'); enter(-3, 1.8, -7, 34, 4); await title(2); look(3, [6, 9.6, 7.6], { turn: 'side' });
  await say(4, { hold: 0.7, hooks: { 0: () => play('step'), 1: () => bg(josephVision.form(1.2)), 2: () => { showName(stewardTag); play('low'); } } });
  await say(5, { hold: 0.8, hooks: { 1: () => play('star'), 3: () => play('low') } }); bg(josephVision.fade(1));
  release(1.2, [6.4, 10, 7.6]); steward.lead(7.4, -1.1, 6); guards.forEach((guard, index) => bg(walkTo(guard, 5.8 - index * 1.2)));
  let caughtUp = false; bg(say(6, { hold: 0.8, hooks: { 0: () => { play('step'); play('step'); }, 2: () => play('low') } }).then(() => caughtUp = true));
  await toMarker(6, 1.8, '跟著家宰追上他們'); steward.stay(); bg(walkTo(steward, 7.4)); await until(() => caughtUp && !steward.to);
  faceEveryone([...brothers, benjamin], 'side', true); look(12, [7, 11, 8], { turn: 'side' });
  await say(7, { hold: 0.7, hooks: { 0: () => showName(brothersTag), 2: () => { play('low'); tremble(brothers, 0.04); } } });
  await say(8, { hold: 0.7, hooks: { 3: () => play('star'), 6: () => play('breath') } });
  await say(9, { hold: 0.7, hooks: { 3: () => play('low') } });
  await say(10, { hold: 0.8, hooks: { 0: () => showName(stewardTag), 4: () => play('low') } });
  donkeys.forEach(donkey => donkey.unloadSack()); const sacks = [9.4, 12.4, 15.4, 18.4, 21.4].map((x, index) => new Actor('sack:1', x, 1.1 + (index % 2) * 0.6, { scale: 0.88 }));
  await say(11, { hold: 0.7, hooks: { 1: () => { play('thud'); sacks.forEach(sack => dustUp(sack.p.x, sack.p.z, 5)); }, 3: () => play('pop') } });
  // 從年長的起，到年幼的為止
  release(0.6, [6.6, 10.4, 7.8]); steward.follow(1.6); let searched = false; bg(say(12, { to: 2, hold: 0.6, keep: true, hooks: { 0: () => play('low'), 1: () => play('step') } }).then(() => searched = true));
  await gather(sacks, '跟著家宰，從年長的查到年幼的', sack => { const isYoungest = sack === sacks[4]; sack.setArt(isYoungest ? 'sack:4' : 'sack:3'); play(isYoungest ? 'star' : 'pop'); if (isYoungest) { glint(sack.p.x, 1.7, sack.p.z, '#ffffff', 34); setMood('grief'); } }, 1.3);
  await until(() => searched); steward.stay(); look(19, [6.4, 10, 7.8], { turn: 'side' }); bg(tweenEnv({ ...EVEN }, 5));
  await say(12, { from: 3, hold: 1.4, hooks: { 3: () => { play('thud'); }, 4: () => { showName(benjaminTag, 2.6); benjamin.face('glum'); }, 5: () => { tremble([...brothers, benjamin]); play('low'); } } });
  await say(13, { hold: 2.4, hooks: { 0: () => { play('creak'); faceEveryone([...brothers, benjamin], 'glum'); }, 1: () => { sacks.forEach(sack => { sack.p.y = -20; }); donkeys.forEach(donkey => donkey.loadSack()); play('thud'); }, 3: () => { driveHerd(donkeys, -30, { facingLeft: true }); [...brothers, benjamin].forEach((person, index) => later(index * 0.08, () => bg(walkTo(person, -26 + index, person.p.z, true)))); play('step'); } } });
  await fade(1, 1.8);
}

// ═════════ 三　俯伏於地 ═════════
async function facesToGround() {
  josephHouse({ hemiI: 1, keyI: 1 }); setMood('grief');
  const joseph = josephAt(20, -1.3), steward = people([['steward', 22.4, -1.5, 'linen'], ['interp', 24, -1.3, 'linen']], { sp: 2 }), brothers = brotherLine(3, { spacing: 1.15 }), benjamin = benjaminAt(16.6, -0.8), josephTag = talk('約瑟', above(joseph.p)), judahTag = talk('猶大', above(brothers.judah.p));
  new Actor('silvercup', 18.4, -0.3, { scale: 0.7 });
  joseph.face('side', true); faceEveryone(steward, 'side', true); faceEveryone(brothers, 'side'); benjamin.face('glum');
  enter(-1, 1.8, -6, 34, 3.6); await title(3); let bowed = false;
  bg(say(14, { hold: 0.9, hooks: { 0: () => { showName(judahTag); play('step'); }, 2: () => showName(josephTag), 3: () => { faceEveryone([...brothers, benjamin], 'bow'); play('thud'); } } }).then(() => bowed = true));
  await toMarker(8, 1.8, '跟著他們走進約瑟的屋裡', { color: '#ffd8a0' }); await until(() => bowed); look(13, [7, 11, 8], { turn: 'side' });
  await say(15, { hold: 0.9, hooks: { 0: () => showName(josephTag), 1: () => play('low'), 4: () => play('low') } });
  brothers.judah.face('side'); bg(walkTo(brothers.judah, 14.6, -0.9));
  await say(16, { hold: 1.2, hooks: { 0: () => showName(judahTag), 1: () => play('breath'), 3: () => play('low'), 6: () => { brothers.judah.face('bow'); play('thunder'); bg(tweenEnv({ hemiI: 0.75, keyI: 0.7 }, 2)); }, 8: () => play('low') } });
  await say(17, { hold: 2, hooks: { 0: () => { showName(josephTag); bg(tweenEnv({ hemiI: 1, keyI: 1 }, 2)); }, 2: () => { play('low'); benjamin.face('glum'); }, 5: () => faceEveryone(brothers, 'glum'), 6: () => play('breath') } });
  await fade(1, 1.6);
}

// ═════════ 四　猶大挨近他 ═════════
async function judahDrawsNear() {
  const house = josephHouse({ hemiI: 0.95, keyI: 0.9 }); setMood('hold');
  const joseph = josephAt(18, -1.2), brothers = brotherLine(1.6, { spacing: 1.05, except: ['judah'] }), benjamin = benjaminAt(12.4, -1.3), judah = people([['judah', 13.8, -0.9, 'plum']], { sp: 2 })[0], judahTag = talk('猶大', above(judah.p));
  joseph.face('side', true); faceEveryone(brothers, 'glum'); benjamin.face('glum'); judah.face('side');
  enter(4, 1.8, -4, 30, 3.6); await title(4); await toMarker(10.6, 1.8, '走到猶大身邊', { color: '#ffd8a0' }); look(14.6, [5.8, 9, 7.8], { turn: 'side', up: [3.3, 2.9] });
  await say(18, { hold: 1, hooks: { 0: () => { showName(judahTag); bg(walkTo(judah, 15.6, -0.9)); play('step'); }, 3: () => play('breath'), 5: () => { judah.face('down'); play('heart'); }, 6: () => judah.face('side') } });
  // 他說到父親的時候，淡淡地看見迦南地的帳棚
  bg(tween(4, t => house.lit.k = 1 - 0.5 * t)); bg(tweenEnv({ ...NIGHT_HALL, hemiI: 0.85 }, 4));
  const spread = P2() ? 0.72 : 1, height = skyHeight(6, 4.4), centre = 14.6, home = figure('tent:2', centre - 4 * spread, height, -3, { k: 0.5, color: '#f0c8a0' }), father = figure('human:israel:down:teal', centre - 0.6 * spread, height, -2.8, { k: 1.05, color: '#ffe2b8' }), child = figure('human:benjamin:down:moss', centre + 1.4 * spread, height, -2.8, { k: 0.86, color: '#d8f4d8' }), lostSon = figure('human:joseph:down:coat', centre + 3.6 * spread, height, -2.8, { k: 0.98, color: '#c8c8e8' });
  await say(19, { hold: 0.6, hooks: { 1: () => play('breath') } });
  await say(20, { hold: 1, hooks: { 1: () => { bg(home.form(1.6)); bg(father.form(1.6)); play('chime'); }, 3: () => bg(child.form(1.2)), 5: () => { bg(lostSon.form(1.2)); play('low'); joseph.face('down'); }, 6: () => bg(lostSon.to(0.35, 1.6)), 8: () => { play('heart'); } } });
  await say(21, { hold: 0.7, hooks: { 0: () => joseph.face('side', true), 1: () => play('low') } });
  await say(22, { hold: 0.8, hooks: { 1: () => play('breath'), 4: () => { bg(father.to(0.4, 1.2)); play('low'); } } });
  await say(23, { hold: 0.7, hooks: { 0: () => bg(father.to(1, 1)), 3: () => play('low') } });
  await say(24, { hold: 0.7, hooks: { 0: () => play('step') } });
  await say(25, { hold: 0.7, hooks: { 0: () => play('breath') } });
  await say(26, { hold: 0.8, hooks: { 1: () => play('low'), 6: () => bg(child.to(0.45, 1)), 8: () => bg(child.to(1, 1)) } });
  await say(27, { hold: 0.8, hooks: { 1: () => play('heart'), 4: () => { bg(child.to(1, 0.8)); bg(lostSon.to(1, 1)); play('chime'); } } });
  await say(28, { hold: 1.2, hooks: { 0: () => { bg(lostSon.to(0.3, 1.6)); play('low'); }, 2: () => { play('low'); joseph.face('glum'); }, 4: () => { bg(lostSon.fade(1.6)); play('breath'); } } });
  await say(29, { hold: 2.4, hooks: { 1: () => { bg(child.fade(1.6)); play('low'); }, 5: () => { bg(father.to(0.35, 2)); play('low'); }, 6: () => { bg(home.fade(2)); }, 7: () => { bg(father.fade(1.6)); play('breath'); } } });
  await fade(1, 1.8);
}

// ═════════ 五　替這童子 ═════════
async function insteadOfTheBoy() {
  const house = josephHouse({ ...NIGHT_HALL, hemiI: 0.85, keyI: 0.8 }); house.lit.k = 0.6; setMood('hold');
  const joseph = josephAt(18.4, -1.2), brothers = brotherLine(1.6, { spacing: 1.05, except: ['judah'] }), benjamin = benjaminAt(12.6, -1.2), judah = people([['judah', 15.8, -0.9, 'plum']], { sp: 2 })[0], judahTag = talk('猶大', above(judah.p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4));
  joseph.face('side', true); faceEveryone(brothers, 'glum'); benjamin.face('side'); judah.face('side');
  enter(5, 1.8, -4, 30, 3.6); await title(5); await toMarker(10.4, 1.8, '走到便雅憫身邊', { color: '#ffd8a0' }); look(14.8, [5.6, 8.8, 7.6], { turn: 'side' });
  await say(30, { hold: 0.9, hooks: { 0: () => { showName(judahTag); play('heart'); }, 1: () => showName(benjaminTag), 4: () => play('low') } });
  await say(31, { hold: 1, hooks: { 0: () => play('breath'), 2: () => play('low'), 6: () => play('low') } });
  await say(32, { hold: 1, hooks: { 0: () => judah.face('down'), 2: () => play('heart'), 7: () => play('low') } });
  const presenceLight = presence(15.8, -2.6, 0.5, 9); setMood('light');
  await say(33, { hold: 1.6, hooks: { 0: () => { judah.face('bow'); play('thud'); }, 2: () => { play('light'); bg(presenceLight.to(1.1, 2)); }, 3: () => play('heart'), 4: () => { benjamin.face('down'); play('chime'); }, 5: () => { brothers.forEach((brother, index) => later(index * 0.1, () => brother.face('side'))); } } });
  await say(34, { hold: 3.4, hooks: { 0: () => { judah.face('side'); play('breath'); }, 2: () => { joseph.face('glum'); play('heart'); }, 3: () => { play('low'); bg(rig.target.pan(17, 4)); }, 4: () => { bg(tween(3, () => { if (R() < 0.16) P().emit({ x: joseph.p.x + (R() - 0.5) * 0.5, y: 2, z: -0.9, vy: -0.5, life: 1.6, size: 0.05, color: '#a8d4ff', bright: 1.4 }); })); } } });
  await fade(1, 2);
}

export const SCENES = [atDawn, overtaken, facesToGround, judahDrawsNear, insteadOfTheBoy];
