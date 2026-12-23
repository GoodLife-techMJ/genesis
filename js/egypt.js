// 約瑟在埃及的各章（四十二到五十）共用的場景、角色和小工具
import { Actor, Beast, DAY, NIGHT2, P2, above, bg, carry, face, field, fire, glint, glow, hall, lampB, lampV, later, lerp, me, onUpdate, people, plant, play, talk, tween, wait } from './kit.js';

// ── 光線與天色 ──
export const HALL_COLUMNS = [-5.6, 3.4, 12.4, 21.4, 30];
export const NIGHT_HALL = { hemi: '#a8b4dc', key: '#b8c8f0', hemiI: 0.72, keyI: 0.6, top: '#241c2c', mid: '#3c3040', bot: '#5c4848', fog: '#40343c' };
export const DROUGHT_DAY = { ...DAY, top: '#7c94a8', mid: '#e0c8a0', bot: '#f8d8a0', fog: '#dcc49c' };
export const GREEN_DAY = { ...DAY, top: '#4c98d8', mid: '#dce0c0', bot: '#fff0bc', fog: '#e4e0b4' };
export const DIM_JAIL = { hemiI: 0.72, keyI: 0.5 };

// ── 小工具 ──
export const showName = (tag, seconds = 2) => { tag.on = true; later(seconds, () => tag.on = false); };
export const walkTo = (person, x, z = person.p.z, faceLeft = false) => { person.rest = ['side', faceLeft]; return person.go(x, z); };
export const faceEveryone = (group, pose, faceLeft = false) => group.forEach(person => person.face(pose, faceLeft));
export const walkEveryone = (group, startX, { spacing = 1.2, faceLeft = false, delay = 0 } = {}) => Promise.all(group.map(async (person, index) => { if (delay) await wait(index * delay); return walkTo(person, startX + index * spacing, person.p.z, faceLeft); }));
export const tremble = (group, strength = 0.07) => group.forEach((person, index) => { const homeX = person.p.x; bg(tween(1, t => person.p.x = homeX + Math.sin(t * 24 + index) * strength * (1 - t))); });
export const portraitScale = () => P2() ? 0.62 : 1;
export const skyHeight = (portrait, landscape) => P2() ? portrait : landscape;

// ── 約瑟的哥哥們，照長幼的次序 ──
export const BROTHERS = [
  { key: 'reuben', kind: 'reubenm', garb: 'ochre', name: '流便' }, { key: 'simeon', kind: 'simeon', garb: 'clay', name: '西緬' }, { key: 'levi', kind: 'levi', garb: 'sky', name: '利未' },
  { key: 'judah', kind: 'judah', garb: 'plum', name: '猶大' }, { key: 'dan', kind: 'dan', garb: 'moss', name: '但' }, { key: 'naphtali', kind: 'naph', garb: 'rose', name: '拿弗他利' },
  { key: 'gad', kind: 'gad', garb: 'ash', name: '迦得' }, { key: 'asher', kind: 'asher', garb: 'sun', name: '亞設' }, { key: 'issachar', kind: 'issa', garb: 'teal', name: '以薩迦' }, { key: 'zebulun', kind: 'zebu', garb: 'wool', name: '西布倫' },
];
// 排成一列；回傳陣列，也可以用名字取人，例如 brothers.judah
export function brotherLine(startX, { spacing = 1.15, z = -1.2, speed = 3, except = [] } = {}) {
  const present = BROTHERS.filter(brother => !except.includes(brother.key));
  const row = people(present.map((brother, index) => [brother.kind, startX + index * spacing, z - (index % 2) * 0.45, brother.garb]), { sp: speed });
  present.forEach((brother, index) => { row[brother.key] = row[index]; });
  return row;
}
export const benjaminAt = (x, z = -0.9) => people([['benjamin', x, z, 'moss', 0.86]], { sp: 3 })[0];
export const josephAt = (x, z = -1.2, garb = 'fine') => people([['josephr', x, z, garb]], { sp: 2.6 })[0];
export const israelAt = (x, z = -1.2) => people([['israel', x, z, 'teal']], { sp: 1.8 })[0];

// ── 牲口：可以馱口袋 ──
export function donkeyTrain(count, startX, { z = -2.6, spacing = 2.2, facingLeft = false, loaded = false, speed = 2.6 } = {}) {
  return Array.from({ length: count }, (_, index) => {
    const donkey = new Beast('donkey', startX + index * spacing, z - (index % 2) * 0.8, { sp: speed, flip: facingLeft });
    donkey.loadSack = () => { donkey.sack ??= carry('sack:1', donkey, -0.1, 0.98, { scale: 0.66, sink: 0 }); return donkey.sack; };
    donkey.unloadSack = () => { donkey.sack?.drop(); donkey.sack = null; };
    if (loaded) donkey.loadSack();
    return donkey;
  });
}
export const driveHerd = (animals, startX, { spacing = 2.2, facingLeft = false } = {}) => animals.forEach((animal, index) => { animal.rest = facingLeft; animal.to = [startX + index * spacing, animal.p.z]; });

// ── 場景 ──
// 迦南地的帳棚（饑荒的時候草是乾的）
export function canaanCamp(environment = DROUGHT_DAY, options = {}) {
  field({ ...environment }, { x0: -34, w: 112, hill: 0.9, n: 300, fl: 0, cr: 0, sun: [-0.2, 0.24], ...options });
  plant([[-9, -5.4, 'olive'], [30, -5.6, 'fig'], [-14, 5.8, 'bush:2'], [32, 5.8, 'rock:1', 0.6]]);
  new Actor('tent:2', 2, -4, { scale: 1.16 }); new Actor('tent:1', 9.4, -4.4, { scale: 1.04 }); new Actor('tent:3', 21, -4.2, { scale: 1.08 });
}
// 埃及的糧倉前面
export function granaryYard(environment = DROUGHT_DAY, options = {}) {
  field({ ...environment }, { x0: -34, w: 112, hill: 0.3, n: 200, fl: 0, cr: 0, sun: [-0.1, 0.3], ...options });
  const granaries = [10, 16.6, 23.2, 29.8].map(x => new Actor('granary:2', x, -4.4, { scale: 1.2 }));
  [[13.4, 'grainheap:1'], [20, 'grainheap:2'], [26.4, 'grainheap:1']].forEach(([x, name]) => new Actor(name, x, -3.1, { scale: 0.8 }));
  return granaries;
}
// 約瑟的房屋裡
export function josephHouse(environment = {}, options = {}) {
  const house = hall(environment, { x1: 36, cols: HALL_COLUMNS, at: 12, ...options });
  [[1.6, 'jar'], [2.8, 'jar'], [32, 'jar'], [25, 'basket']].forEach(([x, name]) => new Actor(name, x, -2.8, { scale: 0.74 }));
  return house;
}
// 法老的宮裡
export function throneHall(environment = {}, options = {}) {
  const palace = hall(environment, { x1: 36, cols: HALL_COLUMNS, at: 15, ...options });
  new Actor('throne', 16, -2.8, { scale: 1.06 });
  const pharaoh = people([['pharaoh', 16, -1.7, 'royal']], { sp: 2 })[0]; pharaoh.face('down');
  return { palace, pharaoh, pharaohTag: talk('法老', above(pharaoh.p, 2.7)) };
}
// 過夜的路旁：一堆火、一間店
export function roadsideNight(fireX = 9) {
  field({ ...NIGHT2, stars: 0.8 }, { x0: -34, w: 96, hill: 0.7, n: 240, fl: 0, cr: 0, sun: null });
  new Actor('house:2', 2, -4.8, { scale: 1.04 }); plant([[-8, -5.6, 'olive'], [20, -5.6, 'olive'], [-14, 5.8, 'bush:2']]);
  fire(fireX, -1.6, 0.75, 0.62, 1); glow(fireX, 2.6, -0.8, () => 1, { k: 26, dist: 17 });
}

// ── 一家一家的名字：父親站在前面，唸到哪個孩子，哪個孩子就亮起來 ──
// families = [{ father: ['reubenm', 'ochre', '流便'], children: ['哈諾', …], girls: ['西拉'], hidden: 父親不在場 }]
export function familyRow(families, startX, { childSpacing = 1.05, familyGap = 2.6 } = {}) {
  const childKinds = ['youth', 'man', 'boy', 'youth', 'boy'], childScales = [0.86, 0.94, 0.66, 0.8, 0.58]; let nextX = startX;
  return families.map(({ father: [kind, garb, name], children, girls = [], hidden = false }) => {
    const fatherX = nextX, father = hidden ? null : people([[kind, fatherX, -1.4, garb]], { sp: 2.6 })[0], lantern = lampV(fatherX - 1.1, -2.8, false); lantern.k = 0.12; father?.face('down');
    const members = [...children, ...girls].map((childName, index) => {
      const x = fatherX + 1.35 + index * childSpacing, isGirl = index >= children.length, person = people([[isGirl ? 'girl' : childKinds[index % 5], x, -1.2 - (index % 2) * 0.55, garb, isGirl ? 0.8 : childScales[index % 5]]], { sp: 2.6 })[0]; person.face('down');
      return { person, tag: talk(childName, above(person.p, 2.5 + (index % 2) * 0.62)) };
    });
    nextX = fatherX + 1.35 + members.length * childSpacing + familyGap;
    const family = { father, lantern, members, x: fatherX, centre: (fatherX + nextX - familyGap) / 2, tag: talk(name, () => {}) };
    if (father) family.tag = talk(name, above(father.p, 2.7));
    family.callFather = () => { bg(lantern.to(1, 0.8)); play('star'); showName(family.tag, 3.4); };
    family.call = index => { const { person, tag } = members[index]; play('pop'); showName(tag, 3); person.face('down'); person.a.u.uBirth.value = 0.55; bg(tween(0.7, t => person.a.u.uBirth.value = 0.55 + 0.45 * t)); glint(person.p.x, person.p.y + 1.6, person.p.z + 0.2, '#ffe2a0', 6); };
    return family;
  });
}
// 依照斷句的順序，一句叫一個名字：callEach(family, 從第幾句開始, 從第幾個孩子開始, 幾個)
export const callEach = (family, firstPhrase, firstChild, count) => Object.fromEntries(Array.from({ length: count }, (_, offset) => [firstPhrase + offset, () => family.call(firstChild + offset)]));
export const followedLantern = families => { const light = { x: families[0].x }; onUpdate(() => { const nearest = families.reduce((best, family) => Math.abs(family.centre - me.p.x) < Math.abs(best.centre - me.p.x) ? family : best); light.x = lerp(light.x, nearest.centre, 0.06); lampB.position.set(light.x, 3, 0.4); lampB.color.set('#ffb060'); lampB.distance = 19; lampB.intensity = 19; }); return light; };
