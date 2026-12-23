// 創世記第四十六章：五幕。別是巴 → 起行 → 兒孫的名字 → 七十人 → 歌珊
import { Actor, Beast, DUSK2, EVEN, G, GOLD, Glows, MORN, NIGHT2, P, P2, R, above, age, altarOn, bg, cart, dustUp, enter, fade, field, figure, fly, gather, input, later, look, mapwalk, people, petals, plant, play, presence, rig, say, setMood, sunTo, talk, tally, title, toMarker, tween, tweenEnv, until, wait } from './kit.js';
import { benjaminAt, brotherLine, callEach, donkeyTrain, driveHerd, faceEveryone, familyRow, followedLantern, GREEN_DAY, israelAt, josephAt, showName, skyHeight, walkEveryone, walkTo } from './egypt.js';

const BEERSHEBA_TO_GOSHEN = [[34.79, 31.25], [34.2, 31.05], [33.4, 30.95], [32.6, 30.75], [31.9, 30.7]];

// ═════════ 一　別是巴 ═════════
async function atBeersheba() {
  field({ ...EVEN }, { x0: -34, w: 104, hill: 0.6, n: 520, fl: 0.04, cr: 0, sun: [-0.26, 0.08] }); plant([[-9, -5.4, 'fig'], [24, -5.6, 'fig'], [-14, 5.8, 'bush:2'], [28, 5.8, 'rock:1', 0.6]]); setMood('land');
  const israel = israelAt(5.4, -1.2), brothers = brotherLine(14.4, { spacing: 1.15 }), israelTag = talk('以色列', above(israel.p)), altar = altarOn(9, -2.6);
  cart('wagon:1', 28, -2.7, { flip: true });
  altar.f.k = 0; altar.s = 0; israel.face('side'); faceEveryone(brothers, 'side', true); new Actor('well', 1, -3.4, { scale: 0.9 });
  enter(-3, 1.7, -7, 28, 3.8); await title(1); let settled = false;
  bg(say(1, { hold: 0.8, hooks: { 0: () => showName(israelTag), 2: () => play('step'), 3: () => play('breath') } }).then(() => settled = true));
  const firewood = [3.4, 6.8, 12].map((x, index) => new Actor('bundle', x, 1.3 + (index % 2) * 0.8, { scale: 0.74 }));
  await gather(firewood, '把柴拿到祭壇那裡', wood => { play('pop'); bg(fly(wood, () => [9, 1.9, -2.3], 0.9, 1.6).then(() => { wood.p.y = -20; altar.f.k = Math.min(1, altar.f.k + 0.34); altar.s = altar.f.k; play('fire'); })); }, 1.3);
  await until(() => settled); look(7.6, [5.6, 8.8, 7.4], { turn: 'up' }); israel.face('pray'); await wait(1.6);
  // 夜間的異象
  bg(tweenEnv({ ...NIGHT2, stars: 1 }, 4)); bg(sunTo(-0.3, -0.14, 3, 0)); bg(tween(4, t => { altar.f.k = 1 - 0.7 * t; altar.s = 1 - t; })); setMood('light'); brothers.forEach(brother => brother.face('sit')); const presenceLight = presence(7, -2.8, 0.5, 10); await wait(2);
  await say(2, { hold: 1, hooks: { 0: () => play('breath'), 1: () => { play('light'); bg(presenceLight.to(1.2, 2)); }, 3: () => { play('word'); israel.face('up'); }, 4: () => play('word'), 6: () => { showName(israelTag); play('heart'); } } });
  await say(3, { hold: 1, hooks: { 0: () => { play('light'); bg(presenceLight.to(1.6, 1.4)); }, 4: () => { play('heart'); petals(24, 7, 8, ['#ffe9b0', '#fff6d8']); }, 5: () => play('rise') } });
  const vision = figure('human:josephr:down:fine', 11, skyHeight(6.6, 4.8), -3, { k: 1.1, color: '#e4f0ff' });
  await say(4, { hold: 2.4, hooks: { 0: () => play('light'), 2: () => { play('chime'); }, 3: () => { bg(vision.form(1.6)); play('heart'); }, 5: () => play('breath') } });
  bg(vision.fade(1.4)); bg(presenceLight.to(0.4, 2)); await wait(1); await fade(1, 1.8);
}

// ═════════ 二　起行 ═════════
async function settingOut() {
  field({ ...MORN }, { x0: -34, w: 124, hill: 0.6, n: 560, fl: 0.04, cr: 0, sun: [0.26, 0.1], path: 0.7 }); plant([[-9, -5.4, 'fig'], [14, -6, 'fig'], [36, -5.6, 'fig'], [-14, 5.8, 'bush:2'], [44, 5.8, 'rock:1', 0.6]]); setMood('land');
  const wagons = [cart('wagon:1', 7, -2.2, { sp: 2.6, riders: [['israel', 'teal', 1.7, 1.62, 0.86]] }), cart('wagon:2', -2.4, -2.5, { sp: 2.6, riders: [['woman', 'rose', 1.6, 1.62, 0.84]] }), cart('wagon:1', -12, -2.2, { sp: 2.6, riders: [['girl', 'sun', 1.7, 1.66, 0.7]] })];
  const brothers = brotherLine(-6, { spacing: 1.5, z: -0.9, speed: 2.6 }), flock = Array.from({ length: 12 }, (_, index) => new Beast(['sheep', 'goat', 'ox', 'sheeps'][index % 4], -20 + index * 1.5, index % 2 ? 2.7 : -3.8, { s: 0.82, sp: 2.5 })), israelTag = talk('雅各', view => view.set(wagons[0].p.x + 1.7, 5, -1.4));
  faceEveryone(brothers, 'side'); enter(-2, 1.8, -8, 48, 3.8); await title(2); wagons.forEach((wagon, index) => { wagon.to = 40 - index * 9.6; }); brothers.forEach((brother, index) => bg(walkTo(brother, 24 + index * 1.5))); driveHerd(flock, 12, { spacing: 1.5 });
  let journeying = false; bg((async () => { await say(5, { hold: 0.7, hooks: { 0: () => { showName(israelTag); play('creak'); }, 2: () => play('step'), 5: () => play('chime') } }); await say(6, { hold: 0.8, hooks: { 0: () => play('sheep'), 3: () => play('step'), 5: () => play('sheep') } }); journeying = true; })());
  await toMarker(26, 1.8, '跟著雅各一家往埃及去'); await until(() => journeying); input.lock = true; await fade(1, 1.4);
  const journey = mapwalk({ ...GOLD }, BEERSHEBA_TO_GOSHEN, { n: 7, kind: 'beast:camel', s: 0.4 }); await fade(0, 1.4); journey.name('別是巴', 0); bg(journey.to(1, 8));
  await say(7, { hold: 2.2, hooks: { 0: () => play('step'), 2: () => play('breath'), 3: () => play('chime'), 4: () => play('step') } }); journey.name('歌珊', BEERSHEBA_TO_GOSHEN.length - 1); await wait(2.6); await fade(1, 1.6);
}

// 夜裡的營地：車輛、帳棚和一盞一盞的燈
function nightCamp(width) {
  field({ ...DUSK2, stars: 0.5 }, { x0: -34, w: width + 62, hill: 0.3, n: 620, fl: 0.06, cr: 0, sun: null }); setMood('still');
  for (let x = -4; x < width; x += 9.4) { new Actor(['tent:1', 'tent:2', 'tent:3'][Math.round(x) % 3 < 0 ? 0 : Math.abs(Math.round(x)) % 3], x, -5.2, { scale: 0.96 }); new Actor(x % 2 > 1 ? 'wagon:2' : 'wagon:1', x + 4.8, -5.6, { scale: 0.84 }); }
}
// 走到下一家；同時把經文唸完
const walkToFamily = async (family, verses, label = '再往前走') => { let spoken = false; bg(verses().then(() => spoken = true)); await toMarker(family.centre, 1.9, label, { color: '#ffd8a0' }); await until(() => spoken); };

// ═════════ 三　兒孫的名字 ═════════
async function namesOfTheChildren() {
  nightCamp(84);
  const families = familyRow([
    { father: ['reubenm', 'ochre', '流便'], children: ['哈諾', '法路', '希斯倫', '迦米'] },
    { father: ['simeon', 'clay', '西緬'], children: ['耶母利', '雅憫', '阿轄', '雅斤', '瑣轄', '掃羅'] },
    { father: ['levi', 'sky', '利未'], children: ['革順', '哥轄', '米拉利'] },
    { father: ['judah', 'plum', '猶大'], children: ['示拉', '法勒斯', '謝拉', '希斯倫', '哈母勒'] },
    { father: ['issa', 'teal', '以薩迦'], children: ['陀拉', '普瓦', '約伯', '伸崙'] },
    { father: ['zebu', 'wool', '西布倫'], children: ['西烈', '以倫', '雅利'], girls: ['底拿'] },
    { father: ['gad', 'ash', '迦得'], children: ['洗非芸', '哈基', '書尼', '以斯本', '以利', '亞羅底', '亞列利'] },
    { father: ['asher', 'sun', '亞設'], children: ['音拿', '亦施瓦', '亦施韋', '比利亞'], girls: ['西拉'] },
  ], 1), [reuben, simeon, levi, judah, issachar, zebulun, gad, asher] = families;
  const israel = israelAt(-1.4, -1.2), israelTag = talk('雅各', above(israel.p)); israel.face('side'); followedLantern(families);
  enter(-3, 1.9, -7, 90, 4.4); await title(3); bg(tweenEnv({ ...NIGHT2, stars: 0.8 }, 20));
  await walkToFamily(reuben, async () => { await say(8, { hold: 0.4, hooks: { 2: () => showName(israelTag), 3: () => reuben.callFather() } }); await say(9, { hold: 0.5, hooks: callEach(reuben, 1, 0, 4) }); }, '沿著營地走，聽他們的名字');
  await walkToFamily(simeon, () => say(10, { hold: 0.5, hooks: { 0: () => simeon.callFather(), ...callEach(simeon, 1, 0, 5), 7: () => simeon.call(5) } }));
  await walkToFamily(levi, () => say(11, { hold: 0.5, hooks: { 0: () => levi.callFather(), ...callEach(levi, 1, 0, 3) } }));
  await walkToFamily(judah, () => say(12, { hold: 0.6, hooks: { 0: () => judah.callFather(), 1: () => play('low'), 2: () => play('low'), ...callEach(judah, 3, 0, 3), 7: () => play('low'), 8: () => judah.call(1), 9: () => judah.call(3), 10: () => judah.call(4) } }));
  await walkToFamily(issachar, () => say(13, { hold: 0.5, hooks: { 0: () => issachar.callFather(), ...callEach(issachar, 1, 0, 4) } }));
  await walkToFamily(zebulun, async () => { await say(14, { hold: 0.5, hooks: { 0: () => zebulun.callFather(), ...callEach(zebulun, 1, 0, 3) } }); await say(15, { hold: 0.9, hooks: { 0: () => play('heart'), 3: () => zebulun.call(3), 4: () => { bg(tally('兒孫', 0, 33, '人', 1.6)); play('chime'); } } }); }); age();
  await walkToFamily(gad, () => say(16, { hold: 0.6, hooks: { 0: () => gad.callFather(), ...callEach(gad, 1, 0, 7) } }));
  await walkToFamily(asher, () => say(17, { hold: 0.6, hooks: { 0: () => asher.callFather(), ...callEach(asher, 1, 0, 4), 5: () => asher.call(4), 6: () => asher.call(3) } }));
  look((gad.centre + asher.centre) / 2, [9, 15, 10], { dist: 30, d: 3, turn: 'up', up: [4.2, 3.6] });
  await say(18, { hold: 2.2, hooks: { 0: () => play('breath'), 3: () => { bg(tally('兒孫', 0, 16, '人', 1.4)); play('chime'); } } }); age(); await fade(1, 1.6);
}

// ═════════ 四　七十人 ═════════
async function seventyPeople() {
  nightCamp(56); bg(tweenEnv({ ...NIGHT2, stars: 0.8 }, 0.1));
  const families = familyRow([
    { father: ['josephr', 'fine', '約瑟'], children: ['瑪拿西', '以法蓮'], hidden: true },
    { father: ['benjamin', 'moss', '便雅憫'], children: ['比拉', '比結', '亞實別', '基拉', '乃幔', '以希', '羅實', '母平', '戶平', '亞勒'] },
    { father: ['dan', 'moss', '但'], children: ['戶伸'] },
    { father: ['naph', 'rose', '拿弗他利'], children: ['雅薛', '沽尼', '耶色', '示冷'] },
  ], 3), [joseph, benjamin, dan, naphtali] = families;
  // 約瑟一家在埃及：用光影表示
  joseph.members.forEach(({ person }) => { person.p.x = -60; }); const height = skyHeight(4.8, 3.6), josephFamily = [['human:josephr:down:fine', -1.6, 1], ['human:asenath:down:royal', 0, 0.96], ['human:manasseh:down:ochre', 1.4, 0.66], ['human:ephraim:down:sky', 2.5, 0.58]].map(([artName, offset, k]) => figure(artName, joseph.centre + offset, height, -2.4, { k, color: '#e4f0ff' })), sonTags = [talk('瑪拿西', view => view.set(joseph.centre + 1.4, height + 2.1, -2.3)), talk('以法蓮', view => view.set(joseph.centre + 2.7, height + 1.4, -2.3))];
  followedLantern(families); enter(-3, 1.9, -7, 50, 4.2); await title(4);
  await walkToFamily(joseph, async () => { await say(19, { hold: 0.5, hooks: { 1: () => { play('star'); bg(josephFamily[0].form(1.2)); } } }); await say(20, { hold: 0.7, hooks: { 1: () => { bg(josephFamily[2].form(0.8)); bg(josephFamily[3].form(0.8)); sonTags.forEach(tag => showName(tag, 3)); }, 3: () => { bg(josephFamily[1].form(1)); play('chime'); } } }); }, '繼續沿著營地走');
  await walkToFamily(benjamin, async () => { await say(21, { hold: 0.6, hooks: { 0: () => benjamin.callFather(), ...callEach(benjamin, 1, 0, 10) } }); await say(22, { hold: 0.7, hooks: { 2: () => { bg(tally('兒孫', 0, 14, '人', 1.2)); play('chime'); } } }); }); age();
  await walkToFamily(dan, () => say(23, { hold: 0.7, hooks: { 0: () => { dan.callFather(); later(0.8, () => dan.call(0)); } } }));
  await walkToFamily(naphtali, async () => { await say(24, { hold: 0.6, hooks: { 0: () => naphtali.callFather(), ...callEach(naphtali, 1, 0, 4) } }); await say(25, { hold: 0.7, hooks: { 3: () => { bg(tally('兒孫', 0, 7, '人', 1)); play('chime'); } } }); }); age();
  // 全家的燈，一盞一盞升到星空裡
  look(naphtali.centre - 6, [10, 17, 11], { dist: 32, d: 3.4, turn: 'up', up: [5.2, 4.4] }); const lights = new Glows(80), centre = naphtali.centre - 6, spread = P2() ? 8 : 13;
  await say(26, { hold: 1.2, hooks: { 0: () => play('step'), 3: () => play('breath'), 4: () => { bg(tally('從雅各所生的', 0, 66, '人', 2.4)); for (let index = 0; index < 66; index++) lights.add(centre + (R() - 0.5) * 2 * spread, skyHeight(7, 5.4) + R() * 4.6, -6, index % 3 ? '#ffe2a0' : '#ffffff', G.time + index * 0.035, 0.26); [0, 1, 2, 3, 4].forEach(index => later(index * 0.45, () => play('star'))); } } });
  await say(27, { hold: 3.4, hooks: { 1: () => play('chime'), 2: () => { [0, 1].forEach(index => lights.add(centre + 2 + index * 1.6, skyHeight(9.6, 8), -6, '#a8d8ff', G.time + index * 0.3, 0.4)); play('star'); }, 4: () => { bg(tally('雅各家', 66, 70, '人', 1.2)); play('light'); play('rise'); } } }); await fade(1, 2);
}

// ═════════ 五　歌珊 ═════════
async function reunion() {
  field({ ...GREEN_DAY }, { x0: -34, w: 112, hill: 0.3, n: 1000, fl: 0.24, cr: 0.02, sun: [-0.2, 0.26] }); plant([[-9, -5.4, 'fig'], [12, -6, 'olive'], [30, -5.6, 'olive'], [-14, 5.8, 'bush:2'], [34, 5.8, 'bush:3']]); setMood('life');
  cart('wagon:1', -3.4, -2.8);
  const israel = israelAt(6.8, -1.2), brothers = brotherLine(-9, { spacing: 1.3, except: ['judah'], z: -1.4 }), benjamin = benjaminAt(3.4, -0.8), judah = people([['judah', 9.6, -1.1, 'plum']], { sp: 3.6 })[0], judahTag = talk('猶大', above(judah.p)), israelTag = talk('以色列', above(israel.p));
  for (let index = 0; index < 10; index++) new Beast(['sheep', 'goat', 'ox', 'sheeps'][index % 4], -10 + index * 1.9, index % 2 ? 2.8 : -4, { s: 0.84, flip: index % 3 === 0 });
  faceEveryone([...brothers, benjamin], 'side'); israel.face('side'); judah.face('side'); enter(-2, 1.8, -7, 40, 3.8); await title(5); bg(walkTo(judah, 30, -1.1)); let arrived = false;
  bg(say(28, { hold: 0.8, hooks: { 0: () => { showName(judahTag); play('step'); }, 3: () => play('step'), 4: () => { play('chime'); play('sheep'); } } }).then(() => arrived = true));
  await toMarker(4.8, 1.8, '走到以色列身邊'); await until(() => arrived); look(10.4, [6.4, 10, 7.6], { turn: 'side' });
  const chariot = cart('chariot', 40, -1.7, { flip: true, sp: 5, beast: 'horse', riders: [['josephr', 'fine', -0.2, 1.5, 0.9]] }); chariot.to = 17.4;
  await say(29, { to: 1, hold: 0.6, keep: true, hooks: { 0: () => { play('step'); dustUp(20, -1.4, 10); }, 1: () => showName(israelTag) } }); await until(() => chariot.to === null);
  chariot.riders[0].mesh.visible = false; const joseph = josephAt(15, -1.1), josephTag = talk('約瑟', above(joseph.p)); joseph.sp = 4.4; joseph.face('side', true); bg(walkTo(joseph, 8, -1.1, true)); showName(josephTag, 2.4); play('step'); await until(() => !joseph.to); bg(rig.target.pan(8, 1.6)); setMood('light');
  const weep = person => bg(tween(5, () => { if (R() < 0.16) P().emit({ x: person.p.x + (R() - 0.5) * 0.5, y: 2, z: person.p.z + 0.3, vy: -0.5, life: 1.6, size: 0.05, color: '#a8d4ff', bright: 1.3 }); }));
  await say(29, { from: 2, hold: 2.6, hooks: { 2: () => play('heart'), 3: () => { israel.face('side'); joseph.face('side', true); weep(joseph); play('low'); }, 4: () => { petals(30, 8, 14, ['#ffe9b0', '#ffc6d4']); weep(israel); }, 5: () => play('heart') } });
  await say(30, { hold: 1.8, hooks: { 0: () => showName(israelTag), 1: () => { play('light'); }, 3: () => { israel.face('up'); play('breath'); } } });
  bg(walkEveryone(brothers, -3.4, { spacing: 1.05 })); bg(rig.target.pan(5.4, 2)); israel.face('side'); joseph.face('side', true);
  await say(31, { hold: 0.7, hooks: { 0: () => showName(josephTag), 2: () => play('step'), 7: () => play('chime') } });
  await say(32, { hold: 0.7, hooks: { 0: () => play('sheep'), 2: () => play('sheep') } });
  await say(33, { hold: 0.7, hooks: { 0: () => play('breath') } });
  await say(34, { hold: 2.4, hooks: { 0: () => showName(josephTag), 3: () => play('sheep'), 7: () => { play('chime'); petals(30, 6, 18, ['#d8f0a0', '#ffe08a']); }, 9: () => play('low') } });
  await fade(1, 2);
}

export const SCENES = [atBeersheba, settingOut, namesOfTheChildren, seventyPeople, reunion];
