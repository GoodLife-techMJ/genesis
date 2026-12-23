// 章節登記表：新的一章只要多一份經文檔、一份劇本檔，再加進這裡
import * as T1 from './scripture-gen01.js';
import * as T2 from './scripture-gen02.js';
import * as T3 from './scripture-gen03.js';
import * as T4 from './scripture-gen04.js';
import * as T5 from './scripture-gen05.js';
import * as T6 from './scripture-gen06.js';
import * as T7 from './scripture-gen07.js';
import * as T8 from './scripture-gen08.js';
import * as T9 from './scripture-gen09.js';
import * as T10 from './scripture-gen10.js';
import * as T11 from './scripture-gen11.js';
import * as T12 from './scripture-gen12.js';
import * as T13 from './scripture-gen13.js';
import * as T14 from './scripture-gen14.js';
import * as T15 from './scripture-gen15.js';
import * as T16 from './scripture-gen16.js';
import * as T17 from './scripture-gen17.js';
import * as T18 from './scripture-gen18.js';
import * as T19 from './scripture-gen19.js';
import * as T20 from './scripture-gen20.js';
import * as T21 from './scripture-gen21.js';
import * as T22 from './scripture-gen22.js';
import * as T23 from './scripture-gen23.js';
import * as T24 from './scripture-gen24.js';
import * as T25 from './scripture-gen25.js';
import * as T26 from './scripture-gen26.js';
import * as T27 from './scripture-gen27.js';
import * as T28 from './scripture-gen28.js';
import * as T29 from './scripture-gen29.js';
import * as T30 from './scripture-gen30.js';
import { SCENES as S1 } from './ch01.js';
import { SCENES as S2 } from './ch02.js';
import { SCENES as S3 } from './ch03.js';
import { SCENES as S4 } from './ch04.js';
import { SCENES as S5 } from './ch05.js';
import { SCENES as S6 } from './ch06.js';
import { SCENES as S7 } from './ch07.js';
import { SCENES as S8 } from './ch08.js';
import { SCENES as S9 } from './ch09.js';
import { SCENES as S10 } from './ch10.js';
import { SCENES as S11 } from './ch11.js';
import { SCENES as S12 } from './ch12.js';
import { SCENES as S13 } from './ch13.js';
import { SCENES as S14 } from './ch14.js';
import { SCENES as S15 } from './ch15.js';
import { SCENES as S16 } from './ch16.js';
import { SCENES as S17 } from './ch17.js';
import { SCENES as S18 } from './ch18.js';
import { SCENES as S19 } from './ch19.js';
import { SCENES as S20 } from './ch20.js';
import { SCENES as S21 } from './ch21.js';
import { SCENES as S22 } from './ch22.js';
import { SCENES as S23 } from './ch23.js';
import { SCENES as S24 } from './ch24.js';
import { SCENES as S25 } from './ch25.js';
import { SCENES as S26 } from './ch26.js';
import { SCENES as S27 } from './ch27.js';
import { SCENES as S28 } from './ch28.js';
import { SCENES as S29 } from './ch29.js';
import { SCENES as S30 } from './ch30.js';
import { G, abortAll, flash, tweenEnv, bg } from './engine.js';
import { S, wipeUI } from './story.js';
import { input } from './hero.js';
import { BLUE, open } from './stagecraft.js';

const mk = (t, scenes) => ({ ...t.CHAPTER, verses: t.VERSES, parts: t.PARTS, scenes });
export const CHAPTERS = [mk(T1, S1), mk(T2, S2), mk(T3, S3), mk(T4, S4), mk(T5, S5), mk(T6, S6), mk(T7, S7), mk(T8, S8), mk(T9, S9), mk(T10, S10), mk(T11, S11), mk(T12, S12), mk(T13, S13), mk(T14, S14), mk(T15, S15), mk(T16, S16), mk(T17, S17), mk(T18, S18), mk(T19, S19), mk(T20, S20), mk(T21, S21), mk(T22, S22), mk(T23, S23), mk(T24, S24), mk(T25, S25), mk(T26, S26), mk(T27, S27), mk(T28, S28), mk(T29, S29), mk(T30, S30)];
export const chapter = n => CHAPTERS[n - 1];

export async function playFrom(n, part = 1) { // 從第 n 章的某一幕開始，走到那一章結束
  abortAll(); wipeUI(); flash.white = 0; flash.black = 1; input.lock = false; const run = G.run, ch = S.ch = chapter(n), last = ch.parts.length;
  try {
    for (let i = part; i <= last; i++) { S.part = i; S.set = 0; await ch.scenes[i - 1](); if (run !== G.run) return; if (i < last) G.updates.clear(); wipeUI(); }
    S.day = last + 1; S.onDay?.(S.day); S.onEnd?.(); bg(tweenEnv({ ...BLUE, rays: 0.1, ...ch.fin }, 4)); await open(3);
  } catch (e) { if (typeof e !== 'symbol') throw e; }
}
