// あゆみんの声（定型ボイスライブラリ）。
// 音声は js/voice-data.js にBase64で埋め込まれているものをデコードして再生する。
// ブラウザの自動再生制限のため、再生はユーザーの操作（タップ等）を起点に呼ぶこと。
import { VOICE_DATA } from './voice-data.js';

const audios = new Map();

function audioFor(name) {
  let a = audios.get(name);
  if (a) return a;
  const b64 = VOICE_DATA[name];
  if (b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    a = new Audio(URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' })));
  } else {
    a = new Audio(`assets/voice/${name}.mp3`);
  }
  audios.set(name, a);
  return a;
}

export function playVoice(name) {
  try {
    const a = audioFor(name);
    a.currentTime = 0;
    const p = a.play();
    if (p) p.catch(() => {});
  } catch {}
}

// index.html から単体で読み込まれたとき用
if (typeof window !== 'undefined') window.playVoice = playVoice;
