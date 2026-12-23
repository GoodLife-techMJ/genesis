// 創世記第四十二章：六幕。下埃及 → 奸細 → 留下一個人 → 口袋 → 那地的主 → 銀包
import { Actor, DUSK2, EVEN, GOLD, NIGHT2, P, P2, above, age, bg, enter, fade, figure, fly, gather, glint, glow, input, jail, lampV, later, look, mapwalk, me, onUpdate, people, play, release, rig, say, setMood, sunTo, talk, tally, title, toMarker, tweenEnv, until, wait } from './kit.js';
import { benjaminAt, brotherLine, canaanCamp, DIM_JAIL, donkeyTrain, driveHerd, DROUGHT_DAY, faceEveryone, granaryYard, israelAt, josephAt, portraitScale, roadsideNight, showName, skyHeight, tremble, walkEveryone, walkTo } from './egypt.js';

const HEBRON_TO_EGYPT = [[35.1, 31.53], [34.79, 31.25], [34.2, 31], [33, 30.85], [32, 30.6], [31.3, 30.1]];

// ═════════ 一　下埃及 ═════════
async function goDownToEgypt() {
  canaanCamp(); setMood('dust');
  const israel = israelAt(3, -1.2), brothers = brotherLine(6.4), benjamin = benjaminAt(1.4, -0.7);
  const israelTag = talk('雅各', above(israel.p)), benjaminTag = talk('便雅憫', above(benjamin.p, 2.4));
  const donkeys = donkeyTrain(5, 19, { z: -3 });
  israel.face('side'); benjamin.face('side'); brothers.forEach((brother, index) => brother.face(index % 3 ? 'sit' : 'side', index % 2 > 0));
  enter(-3, 1.7, -7, 38, 3.8); await title(1); await toMarker(0, 1.7, '走到雅各的帳棚前');
  look(7, [6, 9.6, 7.6], { turn: 'side' });
  await say(1, { hold: 0.8, hooks: { 0: () => showName(israelTag), 2: () => { play('low'); brothers.forEach((brother, index) => brother.face('side', index % 2 > 0)); } } });
  await say(2, { hold: 1, hooks: { 0: () => play('chime'), 3: () => faceEveryone(brothers, 'side', true), 5: () => play('breath') } });
  release(1.2); brothers.forEach((brother, index) => { brother.rest = ['side', false]; later(index * 0.12, () => bg(brother.go(26 + index * 1.2, brother.p.z))); }); driveHerd(donkeys, 30);
  let versesDone = false;
  bg((async () => {
    await say(3, { hold: 0.6, hooks: { 1: () => play('step'), 3: () => play('step') } });
    await say(4, { hold: 1, hooks: { 0: () => { showName(benjaminTag); play('heart'); }, 4: () => play('low') } });
    versesDone = true;
  })());
  await toMarker(20, 1.7, '送十個哥哥出門'); await until(() => versesDone); input.lock = true; await wait(1); await fade(1, 1.4);
  // 地圖：從迦南地到埃及
  const journey = mapwalk({ ...GOLD }, HEBRON_TO_EGYPT, { n: 5, kind: 'beast:donkey', s: 0.4 });
  await fade(0, 1.4); journey.name('迦南', 0); bg(journey.to(1, 8));
  await say(5, { hold: 2.4, hooks: { 0: () => play('step'), 3: () => play('low') } });
  journey.name('埃及', HEBRON_TO_EGYPT.length - 1); await wait(2.4); await fade(1, 1.6);
}

// ═════════ 二　奸細 ═════════
async function calledSpies() {
  granaryYard(); setMood('dust');
  const joseph = josephAt(17, -1.4), interpreter = people([['interp', 14.8, -1.3, 'linen']], { sp: 2.6 })[0];
  const officials = people([['steward', 19.2, -1.6, 'linen'], ['egypt', 21, -1.4, 'linen'], ['egypt', 23, -1.7, 'linen']]), buyers = people([['man', 25, -1, 'clay'], ['woman', 26.4, -1.4, 'rose']]);
  const brothers = brotherLine(-7, { spacing: 1.05, speed: 3.4 }), josephTag = talk('約瑟', above(joseph.p)), brothersTag = talk('哥哥們', above(brothers[5].p));
  joseph.face('down'); faceEveryone(officials, 'side', true); faceEveryone(buyers, 'side', true); interpreter.face('side', true); faceEveryone(brothers, 'side');
  enter(-2, 1.8, -8, 36, 3.8); await title(2);
  bg(walkEveryone(brothers, 2.6, { spacing: 1.12 }));
  let arrived = false; bg(say(6, { hold: 1, hooks: { 0: () => showName(josephTag), 2: () => play('chime'), 4: () => { showName(brothersTag, 2.6); play('step'); }, 5: () => { faceEveryone(brothers, 'bow'); play('thud'); } } }).then(() => arrived = true));
  await toMarker(8, 1.8, '跟著哥哥們走到約瑟面前'); await until(() => arrived);
  look(10.6, [7, 10.8, 8], { turn: 'side' });
  await say(7, { hold: 0.8, hooks: { 0: () => { joseph.face('side', true); showName(josephTag); }, 1: () => play('heart'), 2: () => { joseph.face('down'); play('low'); }, 4: () => interpreter.face('down'), 6: () => faceEveryone(brothers, 'side') } });
  await say(8, { hold: 1, hooks: { 0: () => play('breath'), 1: () => play('low') } });
  // 想起從前的夢：向一捆下拜的禾捆
  bg(tweenEnv({ top: '#343c60', mid: '#6c5c78', bot: '#b08470', fog: '#7c6c78', hemiI: 0.8, keyI: 0.8 }, 1.4)); bg(sunTo(-0.1, 0.3, 1, 0)); await wait(0.9);
  const scale = portraitScale(), sheafY = skyHeight(6.6, 4.9), sheaves = Array.from({ length: 11 }, (_, index) => figure('sheaf', 11 + (index - 5) * 1.75 * scale, sheafY + (index === 5 ? 0.5 : 0), -2.4, { k: (index === 5 ? 0.66 : 0.44) * (P2() ? 0.8 : 1), color: '#ffd890' }));
  await say(9, { hold: 0.9, hooks: { 0: () => { joseph.face('up'); play('star'); }, 1: () => sheaves.forEach((sheaf, index) => later(index * 0.06, () => bg(sheaf.form(1)))), 3: () => { sheaves.forEach(sheaf => bg(sheaf.fade(1.4))); joseph.face('side', true); }, 4: () => { play('thud'); tremble(brothers); } } });
  bg(tweenEnv({ ...DROUGHT_DAY }, 2.4)); bg(sunTo(-0.1, 0.3, 2, 1));
  await say(10, { hold: 0.7, hooks: { 0: () => showName(brothersTag), 2: () => { faceEveryone(brothers, 'glum'); play('low'); } } });
  await say(11, { hold: 0.7, hooks: { 2: () => play('breath') } });
  await say(12, { hold: 0.7, hooks: { 0: () => { showName(josephTag); play('low'); } } });
  await say(13, { hold: 1.2, hooks: { 0: () => faceEveryone(brothers, 'side'), 5: () => play('breath'), 7: () => { play('low'); joseph.face('up'); later(1.2, () => joseph.face('side', true)); } } });
  await say(14, { hold: 0.7, hooks: { 0: () => { showName(josephTag); play('thud'); } } });
  await say(15, { hold: 0.7, hooks: { 2: () => play('low'), 5: () => tremble(brothers) } });
  await say(16, { hold: 1.2, hooks: { 0: () => play('low'), 4: () => faceEveryone(brothers, 'glum'), 10: () => play('thud') } }); await fade(1, 1.4);
  // 監裡三天
  const prison = jail({ ...DIM_JAIL }, { x1: 30, door: 21, warmK: 20 }), prisoners = brotherLine(3.4, { spacing: 1.45, z: -1.4 }); setMood('grief');
  prisoners.forEach((brother, index) => brother.face(index % 3 ? 'sit' : 'glum')); enter(1, 1.7, -4, 26, 3.2); look(9.6, [6.8, 10, 8], { d: 0.1, turn: 'side' });
  let daysPassing = true, clock = 0; onUpdate(dt => { if (!daysPassing) return; clock += dt; prison.lit.k = 0.75 + 0.6 * Math.sin(clock * 1.9 - 1.5); });
  await fade(0, 1.2); await say(17, { hold: 3, hooks: { 0: () => play('clang'), 2: () => bg(tally('監裡', 0, 3, '天', 3)) } }); daysPassing = false; age(); await fade(1, 1.4);
}

// ═════════ 三　留下一個人 ═════════
async function oneStays() {
  const prison = jail({ hemiI: 1.05, keyI: 1 }, { x1: 34, door: 24, warmK: 24 }); prison.lit.k = 1; setMood('hold');
  const brothers = brotherLine(4.6, { spacing: 1.15 }), joseph = josephAt(19.6, -1.2), interpreter = people([['interp', 17.6, -1.4, 'linen']], { sp: 2.6 })[0], guards = people([['egypt', 22, -1.5, 'linen'], ['egypt', 23.4, -1.2, 'linen']], { sp: 2.6 });
  const josephTag = talk('約瑟', above(joseph.p)), reubenTag = talk('流便', above(brothers.reuben.p)), simeonTag = talk('西緬', above(brothers.simeon.p));
  faceEveryone(brothers, 'side'); joseph.face('side', true); interpreter.face('side', true); faceEveryone(guards, 'side', true);
  enter(0, 1.7, -6, 32, 3.6); await title(3); await toMarker(8.6, 1.8, '走到哥哥們和約瑟中間');
  look(13, [6.8, 10.8, 8], { turn: 'side' });
  await say(18, { hold: 0.8, hooks: { 0: () => play('chime'), 1: () => showName(josephTag), 2: () => { play('light'); joseph.face('up'); later(1.4, () => joseph.face('side', true)); } } });
  await say(19, { hold: 0.8, hooks: { 1: () => { play('low'); faceEveryone(brothers, 'glum'); }, 3: () => { faceEveryone(brothers, 'side'); play('chime'); } } });
  await say(20, { hold: 1, hooks: { 0: () => play('heart'), 5: () => faceEveryone(brothers, 'down') } });
  bg(rig.target.pan(9.8, 2));
  await say(21, { hold: 1, hooks: { 0: () => brothers.forEach((brother, index) => brother.face('side', index % 2 > 0)), 2: () => { faceEveryone(brothers, 'glum'); play('low'); }, 4: () => play('breath'), 6: () => play('low') } });
  await say(22, { hold: 1, hooks: { 0: () => { showName(reubenTag); brothers.reuben.face('side'); }, 3: () => play('heart'), 5: () => play('low') } });
  bg(rig.target.pan(17.4, 2));
  await say(23, { hold: 1, hooks: { 0: () => { joseph.face('down'); play('breath'); }, 1: () => { joseph.face('glum'); play('heart'); }, 3: () => interpreter.face('down') } });
  // 約瑟轉身退去，哭了一場
  bg(walkTo(joseph, 27.6)); bg(rig.target.pan(25.4, 2.6)); bg(tweenEnv({ ...DIM_JAIL }, 2.4));
  await say(24, { to: 1, hold: 2.2, hooks: { 0: () => play('step'), 1: () => { joseph.face('glum'); play('low'); P().burst(14, (index, random) => ({ x: joseph.p.x + (random() - 0.5) * 0.5, y: 1.9, z: -0.9, vy: -0.4 - random() * 0.4, life: 1.8, size: 0.05, color: '#a8d4ff', bright: 1.4 })); } } });
  bg(tweenEnv({ hemiI: 1.05, keyI: 1 }, 2)); bg(walkTo(joseph, 19.6, -1.2, true)); bg(rig.target.pan(12.6, 2.6)); await until(() => !joseph.to);
  bg(walkTo(brothers.simeon, 15.8, -0.8)); bg(walkTo(guards[0], 17, -0.9, true)); bg(walkTo(guards[1], 14.6, -1.4));
  await say(24, { from: 2, hold: 2, hooks: { 2: () => showName(josephTag), 4: () => { showName(simeonTag, 2.4); play('low'); }, 5: () => play('clang'), 6: () => { brothers.simeon.face('glum'); faceEveryone(brothers.filter(brother => brother !== brothers.simeon), 'glum'); } } });
  await fade(1, 1.6);
}

// ═════════ 四　口袋 ═════════
async function silverInSack() {
  granaryYard({ ...GOLD }); setMood('land');
  const joseph = josephAt(24, -1.4), steward = people([['steward', 21.6, -1.3, 'linen']], { sp: 2.6 })[0], brothers = brotherLine(3, { except: ['simeon'], spacing: 1.2 }), donkeys = donkeyTrain(5, 6, { z: -2.7, spacing: 2.6 }), josephTag = talk('約瑟', above(joseph.p));
  joseph.face('side', true); steward.face('side', true); faceEveryone(brothers, 'side');
  enter(0, 1.8, -7, 34, 4); await title(4);
  const sacks = [7, 11, 15, 19].map((x, index) => new Actor('sack:3', x, 1.7 + (index % 2) * 0.6, { scale: 0.86 }));
  let filled = false; bg(say(25, { hold: 0.8, hooks: { 0: () => showName(josephTag), 1: () => play('chime'), 3: () => { play('star'); sacks.forEach(sack => glint(sack.p.x, 1.5, sack.p.z, '#e8f0ff', 8)); }, 6: () => play('step') } }).then(() => filled = true));
  await gather(sacks, '幫他們把糧食馱在驢上', (sack, order) => { sack.setArt('sack:1'); play('pop'); const donkey = donkeys[order]; bg(fly(sack, () => [donkey.p.x, 1.6, donkey.p.z + 0.1], 0.8, 1.2).then(() => { sack.p.y = -20; donkey.loadSack(); play('thud'); })); }, 1.3);
  await until(() => filled); donkeys[4].loadSack(); look(me.p.x - 2, [6.4, 10, 7.6], { turn: 'side', flip: true });
  driveHerd(donkeys, -24, { facingLeft: true }); brothers.forEach((brother, index) => later(index * 0.1, () => bg(walkTo(brother, -20 + index * 1.2, brother.p.z, true))));
  await say(26, { hold: 1.8, hooks: { 0: () => play('step'), 2: () => { play('step'); play('breath'); } } }); await fade(1, 1.4);
  // 住宿的地方
  roadsideNight(9); setMood('still');
  const camp = brotherLine(3.4, { except: ['simeon'], spacing: 1.5 }), resting = donkeyTrain(3, 14.6, { z: -3, spacing: 2.4 }), sack = new Actor('sack:1', 12.6, -0.4, { scale: 0.9 }), finder = camp.gad, finderTag = talk('他們中間的一個人', above(finder.p));
  camp.forEach((brother, index) => brother.face('sit', index > 4)); finder.p.set(13.8, 0.75, -1); finder.face('side', true);
  enter(6.4, 1.8, -4, 24, 3.4); look(9.6, [6.2, 9.8, 7.6], { d: 0.1, turn: 'side' }); await fade(0, 1.6);
  await say(27, { hold: 1.4, hooks: { 0: () => play('fire'), 2: () => showName(finderTag), 3: () => { sack.setArt('sack:2'); play('pop'); }, 4: () => resting[0].jump(), 5: () => { sack.setArt('sack:3'); play('star'); glint(12.6, 1.6, -0.2, '#e8f0ff', 22); }, 7: () => { finder.face('glum'); play('low'); } } });
  await say(28, { hold: 2.8, hooks: { 0: () => { finder.face('side', true); }, 2: () => { camp.forEach((brother, index) => brother.face('side', index > 5)); play('thud'); }, 4: () => { tremble(camp); play('heart'); }, 5: () => { tremble(camp); play('heart'); }, 6: () => { faceEveryone(camp, 'up'); play('light'); bg(tweenEnv({ stars: 1.2 }, 2)); }, 7: () => play('breath') } });
  await fade(1, 1.8);
}

// ═════════ 五　那地的主 ═════════
async function lordOfTheLand() {
  canaanCamp({ ...EVEN }, { sun: [-0.26, 0.08] }); setMood('hold');
  const israel = israelAt(4, -1.2), benjamin = benjaminAt(2.6, -0.7), brothers = brotherLine(16, { except: ['simeon'], speed: 3.2 }), donkeys = donkeyTrain(4, 27, { loaded: true, facingLeft: true }), israelTag = talk('雅各', above(israel.p)), brothersTag = talk('兒子們', above(brothers[3].p));
  israel.face('side'); benjamin.face('side'); faceEveryone(brothers, 'side', true);
  enter(-1, 1.7, -7, 34, 3.8); await title(5); bg(walkEveryone(brothers, 6.6, { spacing: 1.2, faceLeft: true })); driveHerd(donkeys, 17.6, { facingLeft: true });
  let gathered = false; bg(say(29, { hold: 0.7, hooks: { 0: () => play('step'), 2: () => showName(israelTag), 4: () => showName(brothersTag) } }).then(() => gathered = true));
  await toMarker(2.4, 1.7, '走到雅各身邊'); await until(() => gathered); look(8, [6.2, 9.8, 8], { turn: 'side', up: [3.4, 3] });
  bg(tweenEnv({ ...DUSK2 }, 6)); const scale = portraitScale(), centre = 8.4, height = skyHeight(6.6, 4.8);
  const lord = figure('human:josephr:down:fine', centre, height, -2.6, { k: 1.5, color: '#a8d0ff' }), sons = Array.from({ length: 12 }, (_, index) => figure('human:man:down:wool', centre + (index - 5.5) * 1.5 * scale, height - 0.1, -2.6, { k: 0.62 * (P2() ? 0.8 : 1), color: index === 10 ? '#8c98b8' : index === 11 ? '#a8f0c4' : '#ffd8a0' }));
  await say(30, { hold: 0.8, hooks: { 0: () => { bg(lord.form(1.6)); play('star'); }, 1: () => play('low'), 3: () => tremble(brothers, 0.04) } });
  await say(31, { hold: 0.7, hooks: { 0: () => bg(lord.fade(1.2)), 1: () => play('breath') } });
  await say(32, { hold: 1.2, hooks: { 1: () => sons.forEach((son, index) => later(index * 0.07, () => bg(son.form(0.8)))), 3: () => { bg(sons[10].to(0.25, 1)); play('low'); israel.face('glum'); }, 4: () => { bg(sons[11].to(1.6, 0.8)); play('chime'); } } });
  await say(33, { hold: 0.8, hooks: { 0: () => { sons.forEach(son => bg(son.fade(1))); bg(lord.to(1, 1.4)); }, 3: () => play('low'), 6: () => play('step') } });
  await say(34, { hold: 1.8, hooks: { 0: () => { benjamin.face('down'); israel.face('side', true); play('heart'); }, 6: () => bg(lord.fade(1.6)), 8: () => play('breath') } });
  await fade(1, 1.6);
}

// ═════════ 六　銀包 ═════════
async function moneyBags() {
  canaanCamp({ ...DUSK2 }, { sun: null }); setMood('hold');
  const israel = israelAt(5, -1.2), benjamin = benjaminAt(3.6, -0.7), brothers = brotherLine(8, { except: ['simeon'], spacing: 1.25 }), lamp = lampV(6.6, -2.8), israelTag = talk('雅各', above(israel.p)), reubenTag = talk('流便', above(brothers.reuben.p));
  glow(6.6, 3, 0, () => lamp.k, { k: 26, dist: 18 }); israel.face('side'); benjamin.face('side'); faceEveryone(brothers, 'side', true);
  enter(-1, 1.7, -7, 28, 3.8); await title(6);
  const sacks = [6.4, 9.4, 12.4, 15.4, 18.4].map((x, index) => new Actor('sack:1', x, 0.9 + (index % 2) * 0.7, { scale: 0.84 }));
  let found = false; bg(say(35, { to: 3, hold: 0.8, keep: true, hooks: { 0: () => play('step'), 1: () => play('low') } }).then(() => found = true));
  await gather(sacks, '和他們一起打開口袋', sack => { sack.setArt('sack:3'); play('star'); glint(sack.p.x, 1.6, sack.p.z, '#e8f0ff', 16); }, 1.3); await until(() => found);
  look(9, [6.2, 9.8, 7.8], { turn: 'side' });
  await say(35, { from: 4, hold: 1.4, hooks: { 4: () => { faceEveryone(brothers, 'glum'); israel.face('glum'); }, 6: () => { tremble([...brothers, israel]); play('heart'); } } });
  bg(tweenEnv({ ...NIGHT2, stars: 0.5 }, 5)); const height = skyHeight(6.8, 5), josephLight = figure('human:joseph:down:coat', 6.4, height, -2.6, { k: 1, color: '#ffd8a0' }), simeonLight = figure('human:simeon:down:clay', 9.6, height, -2.6, { k: 1, color: '#ffb890' });
  await say(36, { hold: 1.6, hooks: { 0: () => showName(israelTag), 2: () => play('low'), 4: () => bg(josephLight.form(1.2)), 5: () => { bg(simeonLight.form(1.2)); play('low'); }, 6: () => { israel.face('side', true); bg(walkTo(benjamin, 4.2, -0.8)); play('heart'); }, 8: () => { bg(josephLight.fade(2)); bg(simeonLight.fade(2)); israel.face('glum'); } } });
  await say(37, { hold: 1, hooks: { 0: () => { showName(reubenTag); bg(walkTo(brothers.reuben, 6.8, -0.9, true)); }, 3: () => play('low'), 7: () => play('breath') } });
  await say(38, { hold: 3.2, hooks: { 0: () => showName(israelTag), 1: () => { israel.face('side', true); benjamin.face('side'); play('heart'); }, 3: () => play('low'), 8: () => { israel.face('glum'); bg(lamp.to(0.35, 4)); }, 9: () => play('low'), 11: () => { faceEveryone(brothers, 'glum'); play('breath'); } } });
  await fade(1, 2);
}

export const SCENES = [goDownToEgypt, calledSpies, oneStays, silverInSack, lordOfTheLand, moneyBags];
