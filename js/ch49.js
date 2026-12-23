// 創世記第四十九章：五幕。聚集 → 小獅子 → 海口和道上 → 樹枝 → 歸到列祖
import { Actor, DUSK2, G, Glows, NIGHT2, P, P2, above, at, bg, enter, fade, field, figure, glint, glow, lampB, lampV, later, lerp, look, onUpdate, petals, plant, play, presence, release, rig, say, setMood, stars, talk, tentroom, title, toMarker, tween, tweenEnv, until, vanish } from './kit.js';
import { benjaminAt, brotherLine, faceEveryone, israelAt, josephAt, portraitScale, showName, skyHeight, walkTo } from './egypt.js';

const CLEAR_NIGHT = { ...NIGHT2, stars: 1 };
const ALL_SONS = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun'], CHINESE_NAME = { reuben: '流便', simeon: '西緬', levi: '利未', judah: '猶大', dan: '但', naphtali: '拿弗他利', gad: '迦得', asher: '亞設', issachar: '以薩迦', zebulun: '西布倫', joseph: '約瑟', benjamin: '便雅憫' };

// 帳棚前的夜晚：以色列坐在床上，兒子們站成一列
function gatheringPlace(environment = CLEAR_NIGHT) {
  field({ ...environment }, { x0: -34, w: 116, hill: 0.3, n: 700, fl: 0.1, cr: 0, sun: null }); plant([[-10, -5.6, 'fig'], [40, -5.6, 'olive'], [-14, 5.8, 'bush:2'], [44, 5.8, 'bush:3']]);
  new Actor('tent:2', 2.4, -4.2, { scale: 1.24 }); new Actor('bed', 3.6, -2.4, { scale: 1.1 }); [7, 14.6, 22.2, 29.8].forEach(x => { lampV(x, -2.8, false).k = 0.7; }); glow(5, 3, 0, () => 1, { k: 26, dist: 18 });
  const israel = israelAt(4.4, -1.3), sons = brotherLine(8, { spacing: 1.9, z: -1.5 }), joseph = josephAt(27, -1.5), benjamin = benjaminAt(28.9, -1.4); sons.joseph = joseph; sons.benjamin = benjamin;
  const tags = Object.fromEntries([...ALL_SONS, 'joseph', 'benjamin'].map((key, index) => [key, talk(CHINESE_NAME[key], above(sons[key].p, 2.5 + (index % 3) * 0.66))])); israel.face('sit'); faceEveryone([...sons, joseph, benjamin], 'side', true);
  return { israel, sons, tags, israelTag: talk('以色列', above(israel.p, 2.5)) };
}
// 唸到誰，誰就往前站一步，臉上亮起來
function stepForward(sons, tags, key) { const son = sons[key]; bg(son.go(son.p.x, -0.6)); son.face('down'); showName(tags[key], 4); play('star'); const light = lampB; onUpdate(() => { if (stepForward.current !== key) return; light.position.set(lerp(light.position.x, son.p.x, 0.12), 3.2, 1); light.color.set('#ffc070'); light.distance = 13; light.intensity = 20; }); stepForward.current = key; }
const overhead = (artName, x, options = {}) => figure(artName, x, skyHeight(options.portraitY ?? 6.4, options.landscapeY ?? 4.6), -2.9, { k: (options.k ?? 1) * (P2() ? 0.84 : 1), color: options.color ?? '#ffe8c0', flip: options.flip });
const approach = async (x, verses, label = '走到下一個兒子那裡') => { let spoken = false; bg(verses().then(() => spoken = true)); await toMarker(x, 1.9, label, { color: '#ffd8a0' }); await until(() => spoken); };

// ═════════ 一　聚集 ═════════
async function gatheredTogether() {
  const { israel, sons, tags, israelTag } = gatheringPlace({ ...DUSK2, stars: 0.5 }); setMood('hold'); bg(tweenEnv({ ...CLEAR_NIGHT }, 12)); const everyone = [...sons, sons.joseph, sons.benjamin]; everyone.forEach((son, index) => { const homeX = son.p.x; son.p.x += 16 + index * 0.4; bg(walkTo(son, homeX, son.p.z, true)); });
  enter(-3, 1.9, -7, 40, 4); await title(1); let called = false; bg(say(1, { hold: 0.7, hooks: { 0: () => { showName(israelTag); play('breath'); }, 3: () => play('step'), 5: () => play('low') } }).then(() => called = true));
  await toMarker(2.4, 1.9, '走到以色列的床前', { color: '#ffd8a0' }); await until(() => called); look(7.4, [6, 9.6, 7.8], { turn: 'side', up: [3.3, 2.9] });
  await say(2, { hold: 1, hooks: { 0: () => play('heart'), 2: () => { israel.face('side'); showName(israelTag); } } });
  stepForward(sons, tags, 'reuben');
  await say(3, { hold: 0.8, hooks: { 1: () => play('chime'), 4: () => { play('rise'); glint(sons.reuben.p.x, 2.4, -0.4, '#ffe08a', 18); } } });
  await say(4, { hold: 1.2, hooks: { 0: () => { sons.reuben.face('glum'); play('low'); }, 1: () => { play('splash'); P().burst(50, (index, random) => ({ x: sons.reuben.p.x + (random() - 0.5) * 3, y: 0.9, z: -0.4 + random(), vx: (random() - 0.5) * 1.4, vy: 2.4 + random() * 2, g: 6, life: 1.2, size: 0.06, color: '#a8dcff', bright: 1.1 })); }, 2: () => play('low'), 5: () => play('breath') } });
  // 西緬和利未
  release(0.6, [6.4, 10, 7.8]); stepForward(sons, tags, 'simeon'); showName(tags.levi, 4); bg(sons.levi.go(sons.levi.p.x, -0.6)); const blades = overhead('blades', 10.9, { k: 0.9, color: '#e4ecff' });
  await approach(8.6, () => say(5, { hold: 0.8, hooks: { 0: () => play('low'), 1: () => { bg(blades.form(1.2)); play('clang'); } } }), '走到西緬和利未那裡'); look(10.4, [6, 9.6, 7.8], { turn: 'side', up: [3.3, 2.9] });
  await say(6, { hold: 1, hooks: { 0: () => play('low'), 2: () => play('breath'), 4: () => { play('thunder'); sons.simeon.face('glum'); sons.levi.face('glum'); }, 6: () => play('low') } });
  await say(7, { hold: 1.8, hooks: { 0: () => play('thunder'), 2: () => play('low'), 4: () => { bg(blades.fade(1.4)); play('breath'); }, 5: () => { sons.simeon.face('side', true); sons.levi.face('side'); } } }); await fade(1, 1.4);
}

// ═════════ 二　小獅子 ═════════
async function lionsWhelp() {
  const { sons, tags } = gatheringPlace(); setMood('light'); const judahX = sons.judah.p.x; enter(4.6, 1.9, -5, 40, 4); await title(2); await toMarker(judahX - 1.4, 1.9, '走到猶大那裡', { color: '#ffd8a0' }); stepForward(sons, tags, 'judah'); look(judahX, [6, 9.6, 8], { turn: 'up', up: [3.5, 3] });
  const scale = portraitScale(), lion = overhead('beast:lion', judahX + 0.4, { k: 1.5, color: '#ffdca0' }), lioness = overhead('beast:lioness', judahX - 3.4 * scale, { k: 1.2, color: '#ffe8c8' }), scepter = overhead('scepter', judahX + 4 * scale, { k: 0.76, color: '#fff0b0' });
  await say(8, { hold: 0.9, hooks: { 0: () => play('chime'), 1: () => { faceEveryone([...sons].filter(son => son !== sons.judah), 'down'); play('harp'); }, 2: () => play('low'), 5: () => { [...sons, sons.joseph, sons.benjamin].filter(son => son !== sons.judah).forEach(son => son.face('bow')); play('thud'); } } });
  await say(9, { hold: 1.2, hooks: { 0: () => { bg(lion.form(1.4)); play('rumble'); }, 2: () => play('step'), 4: () => play('breath'), 5: () => { bg(lioness.form(1.2)); play('low'); }, 6: () => play('rumble') } }); bg(lioness.fade(1.4));
  const presenceLight = presence(judahX, -2.8, 0.5, 10);
  await say(10, { hold: 1.8, hooks: { 0: () => { bg(scepter.form(1.4)); play('chime'); sons.judah.face('up'); }, 1: () => play('chime'), 3: () => { play('light'); bg(presenceLight.to(1.3, 2)); }, 6: () => { play('rise'); petals(40, judahX, 18, ['#ffe9b0', '#fff6d8']); } } }); bg(lion.fade(1.4)); bg(scepter.fade(1.4)); bg(presenceLight.to(0.3, 2));
  const vine = overhead('dreamvine:3', judahX + 1.6 * scale, { k: 0.62, color: '#e8d8ff', portraitY: 5.8, landscapeY: 4.1 }), donkey = overhead('beast:donkey', judahX - 2.6 * scale, { k: 1, color: '#ffe8c8' });
  await say(11, { hold: 1, hooks: { 0: () => { bg(donkey.form(1.2)); bg(vine.form(1.4)); play('chime'); sons.judah.face('down'); }, 5: () => { play('splash'); P().burst(40, (index, random) => ({ x: judahX + 1.6 * scale + (random() - 0.5) * 3, y: skyHeight(6.6, 5), z: -2.4, vy: -0.6 - random(), life: 2, size: 0.06, color: '#b478cc', bright: 1.2 })); } } });
  await say(12, { hold: 2, hooks: { 0: () => play('heart'), 2: () => { bg(vine.fade(1.6)); bg(donkey.fade(1.6)); play('chime'); } } }); await fade(1, 1.4);
}

// ═════════ 三　海口和道上 ═════════
async function harbourAndRoad() {
  const { sons, tags } = gatheringPlace(); setMood('still'); enter(3, 1.9, -5, 42, 4.6); await title(3); const at = key => sons[key].p.x, scale = portraitScale();
  const ship = [overhead('boat:hull', at('zebulun'), { k: 0.7, color: '#ffe0b8' }), overhead('boat:sail', at('zebulun'), { k: 0.6, color: '#fff0d8', portraitY: 7, landscapeY: 5.2 })], strongDonkey = overhead('beast:donkey', at('issachar'), { k: 1.3, color: '#ffe8c8' }), viper = overhead('viper', at('dan') + 0.6, { k: 1, color: '#e0f0b0' }), raiders = [-2.2, 0, 2.2].map(offset => overhead('spear', at('gad') + offset * scale, { k: 0.7, color: '#e0e8ff' })), feast = overhead('spread:2', at('asher'), { k: 0.9, color: '#ffe8c0' }), doe = overhead('beast:doe', at('naphtali'), { k: 1.2, color: '#ffe8c8' });
  // 照經文的次序：西布倫、以薩迦、但、迦得、亞設、拿弗他利
  await approach(at('zebulun') - 1.2, async () => { stepForward(sons, tags, 'zebulun'); await say(13, { hold: 0.8, hooks: { 0: () => { ship.forEach(part => bg(part.form(1.4))); play('splash'); }, 3: () => play('breath') } }); }, '走到西布倫那裡'); ship.forEach(part => bg(part.fade(1.4)));
  await approach(at('issachar') - 1.2, async () => { stepForward(sons, tags, 'issachar'); await say(14, { hold: 0.6, hooks: { 1: () => { bg(strongDonkey.form(1.2)); play('chime'); } } }); await say(15, { hold: 0.8, hooks: { 0: () => play('breath'), 2: () => { bg(strongDonkey.to(0.6, 1)); play('low'); } } }); }, '走到以薩迦那裡'); bg(strongDonkey.fade(1.4));
  await approach(at('dan') + 1.2, async () => { stepForward(sons, tags, 'dan'); await say(16, { hold: 0.6, hooks: { 0: () => play('chime') } }); await say(17, { hold: 0.9, hooks: { 0: () => { bg(viper.form(1.2)); play('low'); }, 2: () => play('low'), 3: () => play('thud') } }); }, '走到但那裡'); bg(viper.fade(1.2));
  // 我向來等候你的救恩
  look(at('dan') + 0.6, [6, 9.6, 8], { turn: 'up', up: [3.6, 3.1] }); const presenceLight = presence(at('dan') + 0.6, -2.8, 0.55, 11); setMood('light');
  await say(18, { hold: 2.6, hooks: { 0: () => { play('light'); bg(presenceLight.to(1.5, 2)); }, 1: () => { play('heart'); faceEveryone(sons, 'up'); }, 2: () => { play('rise'); petals(36, at('dan'), 16, ['#ffe9b0', '#fff6d8']); } } });
  bg(presenceLight.to(0, 2)); faceEveryone(sons, 'side', true); release(0.4, [6.4, 10, 7.8]); setMood('still');
  await approach(at('gad') + 1.2, async () => { stepForward(sons, tags, 'gad'); await say(19, { hold: 0.8, hooks: { 0: () => { raiders.forEach((spear, index) => later(index * 0.2, () => bg(spear.form(0.8)))); play('clang'); }, 1: () => { play('step'); later(0.8, () => raiders.forEach(spear => bg(spear.fade(1.4)))); sons.gad.face('side'); } } }); }, '走到迦得那裡');
  await approach(at('asher') + 1.2, async () => { stepForward(sons, tags, 'asher'); await say(20, { hold: 0.9, hooks: { 1: () => { bg(feast.form(1.2)); play('chime'); } } }); }, '走到亞設那裡'); bg(feast.fade(1.4));
  await approach(at('naphtali') + 1.4, async () => { stepForward(sons, tags, 'naphtali'); await say(21, { hold: 1.6, hooks: { 1: () => { bg(doe.form(1.2)); play('step'); const homeX = doe.shape.p.x; bg(tween(3, t => { doe.shape.p.x = homeX + Math.sin(t * Math.PI) * 1.4; })); }, 2: () => play('harp') } }); }, '走到拿弗他利那裡'); await fade(1, 1.4);
}

// ═════════ 四　樹枝 ═════════
async function fruitfulBough() {
  const { israel, sons, tags } = gatheringPlace(); setMood('light'); const josephX = sons.joseph.p.x; enter(18, 1.9, -5, 42, 4.2); await title(4); await toMarker(josephX - 2, 1.9, '走到約瑟那裡', { color: '#ffd8a0' }); stepForward(sons, tags, 'joseph'); look(josephX, [6, 9.6, 8], { turn: 'up', up: [3.5, 3] });
  const scale = portraitScale(), bough = overhead('wallvine', josephX, { k: 0.86, color: '#f0ffd8', portraitY: 5.8, landscapeY: 4.2 });
  await say(22, { hold: 1, hooks: { 1: () => { bg(bough.form(1.8)); play('rise'); }, 3: () => play('splash'), 4: () => { play('chime'); petals(20, josephX, 10, ['#d8f0a0', '#e8c8ff']); } } });
  const arrows = [0, 1, 2, 3].map(index => overhead('arrow', josephX + (index % 2 ? 6 : -6) * scale, { k: 1.7, color: '#ffffff', flip: index % 2 > 0, portraitY: 6.4 + index * 0.3, landscapeY: 4.5 + index * 0.4 }));
  await say(23, { hold: 0.8, hooks: { 0: () => play('low'), 1: () => { arrows.forEach((arrow, index) => later(index * 0.2, () => { bg(arrow.form(0.4)); const startX = arrow.shape.p.x; bg(tween(1.1, t => { arrow.shape.p.x = lerp(startX, josephX + (index % 2 ? 2.6 : -2.6) * scale, t); }).then(() => arrow.fade(0.5))); play('thud'); })); }, 2: () => { sons.joseph.face('glum'); play('low'); } } });
  const presenceLight = presence(josephX, -2.8, 0.55, 11);
  await say(24, { hold: 1.2, hooks: { 0: () => { sons.joseph.face('down'); play('chime'); }, 2: () => { play('light'); play('sheep'); bg(presenceLight.to(1.3, 2)); }, 3: () => play('light'), 4: () => play('heart') } });
  await say(25, { hold: 1.2, hooks: { 0: () => play('heart'), 3: () => { petals(40, josephX, 16, ['#c4e2f2', '#ffe9b0', '#ffffff']); play('rise'); }, 5: () => { play('splash'); P().burst(50, (index, random) => ({ x: josephX + (random() - 0.5) * 9, y: 0.8, z: random() * 1.4 - 0.6, vy: 1 + random() * 1.4, life: 2, size: 0.06, color: '#a8f0c4', bright: 1.3 })); }, 7: () => play('chime') } });
  await say(26, { hold: 1.4, hooks: { 2: () => play('breath'), 5: () => { glint(josephX, 2.6, -0.4, '#ffe08a', 26); play('chime'); sons.joseph.face('bow'); } } }); bg(bough.fade(1.6)); bg(presenceLight.to(0.3, 2)); bg(rig.target.pan(josephX + 2.2, 1.6)); stepForward(sons, tags, 'benjamin'); const wolf = overhead('beast:wolf', josephX + 2.6, { k: 1.4, color: '#d0dcff' });
  await say(27, { hold: 1.2, hooks: { 1: () => { bg(wolf.form(1.2)); play('low'); }, 3: () => play('breath') } }); bg(wolf.fade(1.4)); stepForward.current = null;
  look(18.4, [10, 16, 10.6], { dist: 32, d: 3, turn: 'up', up: [4.8, 4] }); faceEveryone([...sons, sons.joseph, sons.benjamin], 'down'); israel.face('side'); const stars = new Glows(20), spread = P2() ? 1.5 : 2.4;
  await say(28, { hold: 3, hooks: { 0: () => { for (let index = 0; index < 12; index++) stars.add(18.4 + (index - 5.5) * spread, skyHeight(9, 7.4) + Math.sin(index * 0.9) * 0.5, -5, index === 3 ? '#ffe08a' : index === 10 ? '#d8f0ff' : '#fff4d8', G.time + index * 0.16, 1.7); play('star'); }, 2: () => { [...ALL_SONS, 'joseph', 'benjamin'].forEach((key, index) => later(index * 0.06, () => showName(tags[key], 5))); play('chime'); }, 5: () => play('harp'), 8: () => play('heart') } }); await fade(1, 1.8);
}

// ═════════ 五　歸到列祖 ═════════
async function gatheredToHisPeople() {
  tentroom({ hemiI: 0.75, keyI: 0.6 }, { warmK: 20, glowAt: 8, x1: 30 }); setMood('grief'); new Actor('bed', 12.4, -2.5, { scale: 1.26 }); const israel = israelAt(11, -1.5), sons = brotherLine(-1.6, { spacing: 1.02, z: -1.3 }), joseph = josephAt(9.4, -1), benjamin = benjaminAt(14.6, -0.9), israelTag = talk('以色列', above(israel.p, 2.5)), lamp = lampV(16.6, -2.7);
  israel.face('sit'); faceEveryone(sons, 'side'); joseph.face('side'); benjamin.face('side', true); glow(15, 3.4, 0.4, () => lamp.k, { k: 13, dist: 15 }); enter(-1, 1.9, -6, 26, 3.2); await title(5); await toMarker(5.6, 1.9, '走到床前', { color: '#ffd8a0' }); look(9.4, [6, 9.4, 7.8], { turn: 'side', up: [3.3, 2.9] });
  const scale = portraitScale(), height = skyHeight(5.8, 4.3), cave = figure('cave', 9.4, height - 0.2, -3, { k: 0.5, color: '#f0e0c0' }), couples = [['abraham', 'sky', -5.4], ['sarah', 'wool', -4.3], ['isaac', 'clay', 3.4], ['rebekah', 'rose', 4.5], ['leah', 'lilac', 6.4]].map(([kind, garb, offset]) => figure(`human:${kind}:down:${garb}`, 9.4 + offset * scale, height, -2.8, { k: 0.92, color: '#ffe8c0' }));
  await say(29, { hold: 1, hooks: { 0: () => showName(israelTag), 1: () => play('low'), 3: () => { bg(cave.form(1.8)); play('breath'); }, 6: () => play('heart') } });
  await say(30, { hold: 0.9, hooks: { 1: () => play('breath'), 3: () => play('low') } });
  await say(31, { hold: 1.2, hooks: { 1: () => { bg(couples[0].form(1)); play('star'); }, 2: () => { bg(couples[1].form(1)); play('star'); }, 3: () => { bg(couples[2].form(1)); play('star'); }, 4: () => { bg(couples[3].form(1)); play('star'); }, 5: () => { bg(couples[4].form(1)); play('heart'); } } });
  await say(32, { hold: 1.2, hooks: { 1: () => play('breath') } }); [cave, ...couples].forEach(shape => bg(shape.fade(2.6)));
  await say(33, { hold: 3.6, hooks: { 0: () => { play('breath'); faceEveryone(sons, 'glum'); }, 1: () => { bg(vanish(israel, 1.2)); later(1, () => new Actor('human:israel:lie:teal', 12.6, -2.3, { y: 1.5, scale: 0.94, shadow: false })); play('low'); }, 2: () => { bg(lamp.to(0, 2.6)); bg(tweenEnv({ hemiI: 0.45, keyI: 0.35 }, 3)); play('low'); joseph.face('glum'); benjamin.face('glum'); }, 3: () => { play('light'); P().burst(30, (index, random) => ({ x: 12.4 + (random() - 0.5) * 2.4, y: 2 + random() * 0.6, z: -1.8, vy: 0.6 + random() * 0.5, life: 4, size: 0.06, color: '#ffe9b0', bright: 1.5 })); }, 5: () => play('breath') } });
  await fade(1, 2.4);
}

export const SCENES = [gatheredTogether, lionsWhelp, harbourAndRoad, fruitfulBough, gatheredToHisPeople];
