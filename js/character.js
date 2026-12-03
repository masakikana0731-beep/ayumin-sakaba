// 看板キャラの設定。
// 「あゆみん酒場」では看板キャラはあゆみん（assets/characters/ayumin/）。
// キャラを増やすときは assets/characters/ に「1キャラ＝1フォルダ」で画像を置き、ここを差し替える。
// 表情の画像がない場合は normal の画像を使う（試作v1では全表情あゆみんの同じ画像）。
// パラパラ漫画にするときは配列で複数枚（例: normal: ['ayumin/ayumin_01.png', …]）。
export default {
  name: 'あゆみん',
  images: {
    normal: 'ayumin/ayumin.svg',
    happy: 'ayumin/ayumin.svg',
    wink: 'ayumin/ayumin.svg',
    surprised: 'ayumin/ayumin.svg',
    sleepy: 'ayumin/ayumin.svg',
    cheers: 'ayumin/ayumin.svg',
  },
};
