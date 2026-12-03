// あゆみんの声（定型ボイスライブラリ：assets/voice/ の mp3）。
// ブラウザの自動再生制限のため、再生はユーザーの操作（タップ等）を起点に呼ぶこと。
// セリフの差し替えは assets/voice/ のファイルを置き換えるだけでよい。
const audios = new Map();

export function playVoice(name) {
  try {
    let a = audios.get(name);
    if (!a) {
      a = new Audio(`assets/voice/${name}.mp3`);
      audios.set(name, a);
    }
    a.currentTime = 0;
    const p = a.play();
    if (p) p.catch(() => {});
  } catch {}
}

// index.html から単体で読み込まれたとき用
if (typeof window !== 'undefined') window.playVoice = playVoice;
