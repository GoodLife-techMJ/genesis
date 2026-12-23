// 創世記第四十八章：四幕。床上 → 兩個兒子 → 右手 → 我知道，我兒
import { Actor, G, Glows, P, above, bg, enter, fade, figure, later, lerp, look, people, petals, play, presence, rig, say, setMood, talk, tentroom, title, toMarker, tween, tweenEnv, until } from './kit.js';
import { israelAt, josephAt, showName, skyHeight, walkTo } from './egypt.js';

const BED_X = 13.4;
// 雅各的帳棚裡：床、燈，和約瑟的兩個兒子
function sickRoom(environment = {}) {
  tentroom({ hemiI: 0.9, keyI: 0.8, ...environment }, { warmK: 24, glowAt: 9, x1: 26 }); new Actor('bed', BED_X, -2.5, { scale: 1.24 });
  const israel = israelAt(BED_X - 2, -1.4), manasseh = people([['manasseh', 0, -0.9, 'ochre', 0.84]], { sp: 2.8 })[0], ephraim = people([['ephraim', 0, -0.7, 'sky', 0.76]], { sp: 2.8 })[0], joseph = josephAt(0, -1.2);
  return { israel, joseph, manasseh, ephraim, tags: { israel: talk('以色列', above(israel.p, 2.5)), joseph: talk('約瑟', above(joseph.p)), manasseh: talk('瑪拿西', above(manasseh.p, 2.4)), ephraim: talk('以法蓮', above(ephraim.p, 2.2)) } };
}

// ═════════ 一　床上 ═════════
async function onTheBed() {
  const { israel, joseph, manasseh, ephraim, tags } = sickRoom(); setMood('still');
  const messenger = people([['man', 7, -1.4, 'clay']], { sp: 2.6 })[0]; israel.face('sit'); israel.p.x = BED_X - 1.2; messenger.face('side'); joseph.p.x = -4; manasseh.p.x = -5.4; ephraim.p.x = -6.6; [joseph, manasseh, ephraim].forEach(person => { person.rest = ['side', false]; });
  enter(0, 1.7, -7, 24, 3.4); await title(1); joseph.lead(8.6, -1.1, 4.4); manasseh.follow(2.2); ephraim.follow(3.2); let informed = false;
  bg(say(1, { hold: 0.8, hooks: { 0: () => play('breath'), 1: () => showName(tags.joseph), 2: () => play('low'), 4: () => { showName(tags.manasseh, 2.6); showName(tags.ephraim, 2.6); }, 5: () => play('step') } }).then(() => informed = true));
  await toMarker(5.6, 1.7, '和約瑟一起走進帳棚', { color: '#ffd8a0' }); [joseph, manasseh, ephraim].forEach(person => person.stay()); bg(walkTo(joseph, 8.8)); bg(walkTo(manasseh, 7.2)); bg(walkTo(ephraim, 5.9)); bg(walkTo(messenger, 17.4, -1.5, true)); await until(() => informed); look(10, [5.6, 8.8, 7.2], { turn: 'side' });
  await say(2, { hold: 1, hooks: { 0: () => play('breath'), 4: () => { showName(tags.israel); play('creak'); }, 5: () => { israel.p.x = BED_X - 1.7; israel.face('side', true); play('heart'); } } });
  // 路斯的夢：從前躺在石頭旁邊看見的光
  bg(tweenEnv({ hemiI: 0.62, keyI: 0.5 }, 3)); const presenceLight = presence(9.4, -2.6, 0.5, 9), height = skyHeight(5.6, 4.2);
  await say(3, { hold: 0.9, hooks: { 1: () => { play('light'); bg(presenceLight.to(1.1, 2)); }, 3: () => play('chime') } });
  await say(4, { hold: 1.2, hooks: { 1: () => { play('rise'); P().burst(46, (index, random) => ({ x: 9.4 + (random() - 0.5) * 9, y: height + random() * 2.4, z: -2.4, vy: 0.1, life: 4, size: 0.07, color: '#fff0c0', bright: 1.6 })); }, 3: () => play('chime'), 5: () => play('heart') } });
  bg(presenceLight.to(0.35, 2)); bg(tweenEnv({ hemiI: 0.9, keyI: 0.8 }, 3));
  await say(5, { hold: 1, hooks: { 3: () => { showName(tags.ephraim); showName(tags.manasseh); ephraim.face('down'); manasseh.face('down'); play('chime'); }, 5: () => play('heart') } });
  await say(6, { hold: 0.8, hooks: { 0: () => { ephraim.face('side'); manasseh.face('side'); } } });
  const rachel = figure('human:rachel:down:sun', 7.2, height, -2.6, { k: 1.05, color: '#ffe8b8' }), stele = figure('stele', 10.4, height - 0.2, -2.6, { k: 0.56, color: '#e8dcc8' });
  await say(7, { hold: 2.4, hooks: { 0: () => { israel.face('down'); play('breath'); }, 2: () => { bg(rachel.form(1.6)); play('low'); }, 5: () => { bg(rachel.to(0.35, 2)); }, 6: () => { bg(stele.form(1.4)); play('low'); israel.face('glum'); }, 8: () => { bg(rachel.fade(2)); bg(stele.fade(2)); play('breath'); } } });
  await fade(1, 1.6);
}

// ═════════ 二　兩個兒子 ═════════
async function twoSons() {
  const { israel, joseph, manasseh, ephraim, tags } = sickRoom({ vig: 0.78 }); setMood('hold');
  israel.face('side', true); joseph.p.x = 7.8; manasseh.p.x = 5.4; ephraim.p.x = 4.2; [joseph, manasseh, ephraim].forEach(person => person.face('side'));
  enter(-2, 1.7, -7, 24, 3.4); await title(2); await toMarker(2.2, 1.7, '走到兩個孩子身邊', { color: '#ffd8a0' }); look(8.4, [5.4, 8.6, 7.2], { turn: 'side' });
  await say(8, { hold: 0.9, hooks: { 0: () => showName(tags.israel), 1: () => { showName(tags.manasseh); showName(tags.ephraim); }, 3: () => play('breath') } });
  await say(9, { hold: 0.9, hooks: { 0: () => showName(tags.joseph), 1: () => { play('light'); joseph.face('down'); }, 3: () => { joseph.face('side'); showName(tags.israel); }, 6: () => play('chime') } });
  bg(tweenEnv({ dof: 0.9, vig: 0.96, hemiI: 0.7 }, 1.6));
  await say(10, { to: 2, hold: 0.8, keep: true, hooks: { 0: () => play('low'), 2: () => { israel.face('sit'); play('breath'); } } });
  bg(tweenEnv({ dof: 0.2, vig: 0.66, hemiI: 0.9 }, 3)); bg(walkTo(manasseh, 9.4, -0.8)); bg(walkTo(ephraim, 10.4, -0.6)); bg(walkTo(joseph, 8, -1.2)); bg(rig.target.pan(9.6, 2));
  await say(10, { from: 3, hold: 1.6, hooks: { 3: () => play('step'), 5: () => { play('heart'); israel.face('side', true); }, 6: () => { petals(20, 10.4, 6, ['#ffe9b0', '#ffc6d4']); play('heart'); } } });
  await say(11, { hold: 1.6, hooks: { 0: () => showName(tags.israel), 1: () => play('breath'), 4: () => { israel.face('up'); play('light'); later(2.2, () => israel.face('side', true)); }, 5: () => play('chime') } });
  bg(walkTo(manasseh, 6.6, -0.8)); bg(walkTo(ephraim, 5.4, -0.6));
  await say(12, { hold: 2.2, hooks: { 0: () => play('step'), 3: () => { joseph.face('bow'); play('thud'); } } }); await fade(1, 1.6);
}

// 從以色列的手到孩子頭上的光；兩道光會交叉
function crossingHands(israel, targets) {
  const lights = new Glows(200), start = G.time;
  targets.forEach(({ person, colour, bend }) => { for (let step = 0; step < 70; step++) { const t = step / 69, x = lerp(israel.p.x + bend * 0.7, person.p.x, t), y = lerp(2.5, 2.35, t) + Math.sin(t * Math.PI) * 0.9; lights.add(x, y, -0.5 + Math.sin(t * Math.PI) * 0.4 * bend, colour, start + t * 1.4, 0.11); } }); return lights;
}

// ═════════ 三　右手 ═════════
async function rightHand() {
  const { israel, joseph, manasseh, ephraim, tags } = sickRoom(); setMood('light');
  israel.p.x = 9.6; israel.face('down'); joseph.p.x = 4.6; manasseh.p.x = 6.4; ephraim.p.x = 3.2; [joseph, manasseh, ephraim].forEach(person => person.face('side'));
  enter(-2, 1.8, -7, 24, 3.4); await title(3); await toMarker(1.4, 1.8, '走到約瑟身邊', { color: '#ffd8a0' }); look(8, [5.4, 8.6, 7.2], { turn: 'side' }); israel.face('sit');
  await say(13, { hold: 1, hooks: { 1: () => { showName(tags.joseph); play('step'); }, 2: () => { showName(tags.ephraim, 3.4); bg(walkTo(ephraim, 11.8, -0.7, true)); }, 5: () => { showName(tags.manasseh, 3.4); bg(walkTo(manasseh, 7.4, -0.8)); }, 8: () => { ephraim.face('down'); manasseh.face('down'); play('chime'); } } });
  // 右手按在以法蓮頭上，左手按在瑪拿西頭上：兩手交叉
  israel.face('down'); bg(tweenEnv({ hemiI: 0.6, keyI: 0.5 }, 2)); await until(() => !ephraim.to && !manasseh.to);
  await say(14, { hold: 1.4, hooks: { 0: () => { showName(tags.israel); crossingHands(israel, [{ person: ephraim, colour: '#ffd070', bend: -1 }]); play('light'); }, 1: () => { showName(tags.ephraim); play('chime'); }, 3: () => { crossingHands(israel, [{ person: manasseh, colour: '#a8d0ff', bend: 1 }]); play('light'); }, 4: () => showName(tags.manasseh) } });
  const presenceLight = presence(9.6, -2.6, 0.5, 10);
  await say(15, { hold: 1.2, hooks: { 0: () => { play('light'); bg(presenceLight.to(1, 2)); israel.face('up'); }, 1: () => play('heart'), 3: () => { play('sheep'); petals(20, 9.6, 8, ['#ffe9b0', '#fff6d8']); } } });
  await say(16, { hold: 3, hooks: { 0: () => play('light'), 3: () => { israel.face('down'); play('heart'); }, 5: () => play('breath'), 9: () => { play('rise'); play('chime'); petals(40, 9.6, 14, ['#ffe9b0', '#d8f0a0', '#c4e2f2']); P().burst(60, (index, random) => ({ x: 9.6 + (random() - 0.5) * 12, y: 2.4 + random() * 4, z: -2, vy: 0.3, life: 4, size: 0.07, color: '#fff0c0', bright: 1.6 })); } } });
  await fade(1, 1.8);
}

// ═════════ 四　我知道，我兒 ═════════
async function iKnowMySon() {
  const { israel, joseph, manasseh, ephraim, tags } = sickRoom({ hemiI: 0.7, keyI: 0.6 }); setMood('hold');
  israel.p.x = 9.6; israel.face('down'); joseph.p.x = 5; joseph.face('side'); manasseh.p.x = 7.4; ephraim.p.x = 11.8; manasseh.face('down'); ephraim.face('down');
  const lightsOnEphraim = crossingHands(israel, [{ person: ephraim, colour: '#ffd070', bend: -1 }]), lightsOnManasseh = crossingHands(israel, [{ person: manasseh, colour: '#a8d0ff', bend: 1 }]);
  enter(-1, 1.8, -7, 24, 3.4); await title(4); await toMarker(2.2, 1.8, '走到約瑟身邊', { color: '#ffd8a0' }); look(8.4, [5.4, 8.6, 7.2], { turn: 'side' });
  await say(17, { hold: 1, hooks: { 0: () => showName(tags.joseph), 2: () => showName(tags.ephraim), 3: () => { joseph.face('glum'); play('low'); }, 4: () => { bg(walkTo(joseph, 8.4, -0.9)); play('step'); }, 6: () => showName(tags.manasseh) } });
  await say(18, { hold: 0.9, hooks: { 0: () => { joseph.face('side'); showName(tags.joseph); }, 3: () => showName(tags.manasseh), 4: () => play('breath') } });
  await say(19, { hold: 1.6, hooks: { 0: () => { showName(tags.israel); play('breath'); }, 2: () => play('heart'), 4: () => { play('heart'); joseph.face('down'); }, 5: () => { play('chime'); manasseh.face('side'); }, 7: () => { showName(tags.ephraim, 2.6); }, 8: () => { play('rise'); petals(24, 11.8, 6, ['#ffe9b0', '#c4e2f2']); } } });
  const presenceLight = presence(9.6, -2.6, 0.5, 10);
  await say(20, { hold: 1.4, hooks: { 0: () => { play('light'); bg(presenceLight.to(1, 2)); }, 4: () => { showName(tags.ephraim, 3); showName(tags.manasseh, 3); play('chime'); }, 6: () => play('breath') } });
  [lightsOnEphraim, lightsOnManasseh].forEach(lights => bg(tween(2, t => { lights.u.k.value = 1 - t; }))); israel.face('sit'); bg(walkTo(joseph, 7.8, -1)); const height = skyHeight(5.6, 4.2), homeland = [figure('tent:2', 5.4, height, -2.8, { k: 0.46, color: '#ffe0b0' }), figure('tree:olive', 11, height, -2.8, { k: 0.5, color: '#e0f0b0' })];
  await say(21, { hold: 1.4, hooks: { 0: () => { showName(tags.israel); joseph.face('side'); }, 1: () => play('low'), 2: () => { play('light'); bg(presenceLight.to(1.3, 1.4)); }, 4: () => { homeland.forEach(shape => bg(shape.form(1.6))); play('chime'); } } });
  await say(22, { hold: 2.8, hooks: { 0: () => play('breath'), 4: () => { play('heart'); joseph.face('down'); }, 6: () => { homeland.forEach(shape => bg(shape.fade(2))); play('chime'); } } });
  await fade(1, 2);
}

export const SCENES = [onTheBed, twoSons, rightHand, iKnowMySon];
