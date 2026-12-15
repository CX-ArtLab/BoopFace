# BoopFace

<p align="center">
  <img src="../assets/readme/boopface-header.jpg" alt="BoopFace：AI ボット、エージェント、インタラクティブなアプリのための軽量で表情豊かなロボットアバターコンポーネント">
</p>

**公式サイト：[boopface.com](https://boopface.com/)** · **オンラインデモ：[BoopFace Studio](https://boopface.com/demo/?lang=ja)**

[English](https://github.com/CX-ArtLab/boopface/blob/main/README.md) | [简体中文](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.zh-CN.md) | [Español](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.es.md) | [Русский](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.ru.md) | [Français](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.fr.md) | [Português](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.pt.md) | [Deutsch](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.de.md) | [日本語](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.ja.md) | [한국어](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.ko.md) | [繁體中文](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.zh-TW.md)

![Version](https://img.shields.io/badge/version-v0.10.3-111111?style=flat-square) [![License](https://img.shields.io/badge/license-MIT-0A7EA4?style=flat-square)](../LICENSE) [![CI](https://github.com/CX-ArtLab/boopface/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/CX-ArtLab/boopface/actions/workflows/validate.yml) [![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/P0E625WIOI)

![Vanilla JavaScript](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000) ![Web Component](https://img.shields.io/badge/Web-Native%20Component-5A67D8?style=flat-square) ![SVG](https://img.shields.io/badge/Rendering-SVG-FFB13B?style=flat-square&logo=svg&logoColor=000) ![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-2EA44F?style=flat-square) ![Embedded](https://img.shields.io/badge/Embedded-ESP32%20%7C%20STM32%20%7C%20Pico-E7352C?style=flat-square&logo=espressif&logoColor=white)

BoopFace は、AI ボット、エージェント、インタラクティブなアプリのための軽量で表情豊かなロボットアバターコンポーネントです。エージェントのどの状態も表情ひとつで伝えられます。

AI アシスタントやエージェントの顔とステータス表示に使えます。チャットアシスタント、コーディングエージェント、さまざまなパーソナルエージェントに。デスクトップのお供、バーチャルペット、デジタルマスコット、チャットボットのアバターにも向いています。

SVG と素の JavaScript で作られたネイティブ Web Component。ランタイム依存ゼロ、MIT ライセンス。平面表示のほか、本当に向きを変える立体の頭にも切り替えられます。頭の形は 22 種類、スキンは 268 種類。

https://github.com/user-attachments/assets/dd9f7de4-da39-46db-9d36-009aafd7eb8c

<p align="center">
  <a href="#クイックスタート">クイックスタート</a> · <a href="#表情">表情</a> · <a href="#設定">設定</a> · <a href="#立体表示と目">立体表示と目</a> · <a href="#頭の形">頭の形</a> · <a href="#スキン">スキン</a> · <a href="#ai-と接続">AI と接続</a> · <a href="#音声会話">音声会話</a> · <a href="#react-と-vue">React と Vue</a> · <a href="#boopface-embedded">組み込み版</a>
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## オンラインで試す

<h3 align="center">公式サイト</h3>

<p align="center">
  <a href="https://boopface.com/"><b>boopface.com</b></a>
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

<h3 align="center">BoopFace Studio オンラインデモ</h3>

<p align="center">
  <a href="https://boopface.com/demo/?lang=ja"><b>Studio を開く</b></a> · <a href="https://boopface.com/demo/?lang=ja#skins">スキンを選ぶ</a> · <a href="https://boopface.com/demo/?lang=ja#agent">AI 接続を試す</a>
</p>

<p align="center">
  <img src="../assets/demo/boopface-demo.gif" alt="BoopFace のインタラクションデモ" width="560">
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

<h3 align="center">BoopFace Embedded 組み込み版シミュレーター</h3>

<p align="center">
  <a href="https://boopface.com/hardware/?lang=ja"><b>組み込み版シミュレーターを開く</b></a>（58 種類のボード画面プリセット）
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 0.10 の更新内容

- 新機能：頭の形を 19 種類追加。より多くの場面で使えます。 [詳しく](#頭の形)
- 新しい表情：8 つの表情を追加。 [詳しく](#表情)
- 新しいスキン：80 種類を追加し、全 268 種類に。 [詳しく](#スキン)
- 音声エフェクト：カラフルエフェクトを追加、配色は 8 種類。 [詳しく](#音声会話)
- 組み込み版 0.2.3：8 つの新しい表情を追加。 [詳しく](#boopface-embedded)

0.9 では立体の頭、音声会話キット、なでる反応が加わりました。詳細は [CHANGELOG](../CHANGELOG.md) をご覧ください。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## BoopFace の特長

- ネイティブ Web Component、SVG 描画 + 素の JavaScript、ランタイム依存ゼロ、どのフレームワークでも使える
- 感情を表現できるアバターコンポーネント。さまざまな状態にそれぞれの表情で応える
- 40 種類以上の表情で、生きているような存在感
- インタラクティブ：目がポインターを追い、ドラッグ、つぶす、押す、アンテナを引く、なでるのすべてに反応
- 平面と立体の 2 スタイル、22 種類の頭の形、268 種類のスキンをいつでも着せ替え
- AI ストリームのイベントがそのまま表情を動かす（AG-UI、OpenAI、Anthropic、Vercel AI SDK）。音声会話にも対応
- 軽量：ライト版は約 66 KB
- BoopFace Embedded 組み込み版：同じ表情が開発ボードの画面でも動く（ESP32、STM32、Raspberry Pi Pico）

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## クイックスタート

```bash
npm install boopface
```

```js
import 'boopface';
```

```html
<boop-face id="avatar" view="3d"></boop-face>
```

初期化コードは不要で、アバターは自分でまばたきして待機します。`view="3d"` は公式サイトの立体の頭です。書かなければ平面のアバター（既定値で、より軽量）になります。

```js
const avatar = document.querySelector('#avatar');
avatar.play('success');
```

npm を使わない場合：[最新リリース](https://github.com/CX-ArtLab/boopface/releases/latest)から `boopface-x.y.z.zip` をダウンロードし、ページの隣に展開して `<script type="module" src="./boopface/boopface.js"></script>` で読み込みます。

**サイズ**（gzip 後の転送サイズ）

| ビルド | サイズ |
| --- | --- |
| ライト版 `import 'boopface/lite'`、スキンなし | 約 66 KB |
| フル版、ページでスキン未使用 | 約 81 KB |
| フル版、スキン使用 | 約 161 KB（スキンのコードは初めて使うときに読み込み） |

立体に切り替えるとさらに約 14 KB、頭の形を使うとさらに約 9 KB を読み込みます。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 表情

```js
avatar.play('success');   // 1 回再生
avatar.startWaiting();    // stopWaiting() か別の表情まで待機を続ける
avatar.reset();           // 待機に戻る
```

それぞれの表情の動きは [Studio](https://boopface.com/demo/?lang=ja) で確認できます。

| アクション | 向いている場面 |
| --- | --- |
| `idle` | デフォルト状態 |
| `bored` | しばらく何も起きていない |
| `waiting-spin` | 返信待ち（デフォルト） |
| `waiting-wrap` | 返信待ち |
| `waiting-wave` | 返信待ち |
| `waiting-bloom` | 返答待ち。音声会話のために作られた形 |
| `waiting-cross` | 返信待ち。音声対話にも |
| `shape-wait` | 返信待ち |
| `input` | ユーザーが入力中 |
| `listening` | 音声会話：ユーザーが話している |
| `speaking` | 音声会話：AI が答えている |
| `affirm` | 了解・確認 |
| `success` | タスク完了 |
| `failure` | タスクや接続の失敗 |
| `wary` | ユーザーの確認が必要な操作 |
| `inspect` | 内容の確認・レビュー |
| `observe` | じっくり見る、読み取る |
| `think` | 答える前に考える |
| `ponder` | じっくり検討する |
| `bow` | お礼、お詫び、あいさつ |
| `angry` | コンテンツがブロックされた |
| `refuse` | できない、またはしない依頼 |
| `shake` | 同意しない、見たくない |
| `surprise` | 予想外のこと |
| `love` | 感謝・好意 |
| `wink` | あいさつ、冗談 |
| `smug` | 得意げ、いたずらっぽく |
| `bounce` | うれしい、お祝い |
| `smug-bounce` | ちょっと得意 |
| `dizzy` | 目が回る、情報が多すぎる |
| `random` | ランダムな選択、遊び心 |
| `sleep` | 長時間操作がない |
| `wake` | 操作が再開した |
| `fly-left` / `fly-right` / `fly-up` / `fly-down` | 送信、出発、切り替え |
| `sneeze` | ちょっとした笑い、ハプニング |
| `puppy-eyes` | お願い、甘える |
| `doze` | 眠い、待ちくたびれた |
| `beat` | 音楽を聴く、ご機嫌 |

待機スタイル：`startWaiting({ variant: 'spin' | 'wrap' | 'wave' | 'bloom' | 'cross' })`。0.5 の旧アクション名は 1.0 まで使えます。[移行表](../CHANGELOG.md#upgrading-from-05x)をご覧ください。

典型的なリクエストの流れ：

```js
avatar.startWaiting();
try {
  const result = await runAgentRequest();
  await avatar.play(result.ok ? 'success' : 'failure');
} catch {
  await avatar.play('failure');
}
```

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 設定

```html
<boop-face size="160" view="3d" color="#08090b" eye-color="#2bd67b" auto-sleep="30000"></boop-face>
```

| 属性 | 用途 | 実行時メソッド |
| --- | --- | --- |
| `size` | アバターのサイズ（px） |  |
| `view` | `2d`（既定、平面）または `3d` | `setView()` |
| `color` | アバターのメインカラー |  |
| `eye-color` | 目の色。`transparent` で目から背景が透けて見える | `setEyeColor()` |
| `eye-style` | 既定は丸みのある目。`sharp` で以前の直線的な切り口に戻す |  |
| `skin` | スキン番号（例：`301`）。省略すると単色 | `setSkin()` |
| `auto-sleep` | 自動スリープまでの待機時間。`0` で無効 |  |
| `wake-on` | 自動ウェイク方針：`activity`、`interaction`、`manual` |  |
| `motion` | モーション方針：`auto`、`reduce`、`full` |  |
| `idle-gaze` | 待機中にときどき目がきょろきょろする。`false` で正面を見たまま | `setIdleGaze()` |
| `petting` | おでこの上でポインターを何度か往復させると、目を閉じてすり寄ってくる。`false` で無効 | `setPetting()` |
| `press-squeeze` | 中央を長押しして圧縮。`false` で無効化 | `setPressSqueeze()` |
| `antenna` | `false` でアンテナの玉を隠す |  |
| `antenna-drag` | アンテナを引っぱり、ばねで戻って目が回るリアクション。`false` で無効 | `setAntennaDrag()` |

その他のメソッド：`setPointerFollow(false)` でポインター追従をオフ、`setHeadRoundness(75)` で頭の丸みを調整。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 立体表示と目

- **立体**：`view="3d"` で頭に厚みと曲面が生まれ、本当にポインターの方を向き、向き終わると小さく弾んで止まります。すべての表情、スキン、色はそのまま使えます。立体のコードは初めて 3D にしたときに読み込まれます。
- **表情とともに頭が動く**：頭が目と一緒に向きを変え、うなずき、跳ねます。`motion="reduce"` では静止します。
- **丸い目**：細めた目やまばたきなどの細いすき間は両端が丸くなります。`eye-style="sharp"` で直角の切り口に戻ります。
- **目の色**：`eye-color` は単色のアバターと 125 種類のスキンで使えます。残り 143 種類のスキンは質感のある目のままです（`SKINS[番号].eyeColor` で確認できます）。`transparent` はすべてのスキンで使えます。
- **インタラクション**：目がポインターを追います。頭をドラッグするとゼリーのように変形し、中心を押すとつぶれ、アンテナは引っぱると弾んで戻ります。おでこの上でポインターを何度か動かすと、目を閉じてすり寄ってきます。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 頭の形

頭の形は 22 種類（0.10 で 19 種類追加）：オリジナルの四角・標準・丸の 3 種類、花びら 4〜8 枚の花 5 種類、3〜6 辺の多角形 4 種類、そのほか 10 種類。どの形にも専用の立体の厚みがあり、すべての表情、スキン、操作がそのまま使えます。

```html
<boop-face head-shape="cloud"></boop-face>
```

```js
avatar.setHeadShape('cloud');
avatar.setHeadShape('flower', { petals: 6 }); // 花：花びら 4〜8 枚
avatar.setHeadShape('polygon', { sides: 3 }); // 多角形：3〜6 辺
avatar.setHeadShape('original');              // 元の頭に戻す
```

| 名前 | 形 | 名前 | 形 | 名前 | 形 |
| --- | --- | --- | --- | --- | --- |
| `original` | オリジナル（`setHeadRoundness()` で四角〜丸） | `flower` | 花 | `polygon` | 多角形 |
| `pillow` | まくら | `cloud` | 雲 | `ghost` | おばけ |
| `bot` | フラットロボット | `fire` | 炎 | `cat` | ネコ |
| `water` | 水 | `alien` | エイリアン | `helmet` | ヘルメット |
| `retro-bot` | レトロロボット |  |  |  |  |

アンテナが付くのは `original`、`bot`、`retro-bot` だけです。フル版でもライト版でも使え、形のコードは初めて使うときに読み込みます。`HEAD_SHAPES` ですべての名前を取得できます。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## スキン

22 シリーズ 268 種類のスキン。光がポインターを追い、すべて純粋な SVG です。番号は永久に変わりません。先頭がシリーズ番号、下 2 桁がシリーズ内の番号です（305 = シリーズ 3 の 5 番目）。

```html
<boop-face skin="301"></boop-face>
```

```js
avatar.setSkin(102);
avatar.setSkin(null); // 単色に戻す
```

<img src="../assets/readme/boopface-skin-gallery.jpg" alt="BoopFace のスキン：おすすめ、シリーズ絞り込み、検索" width="100%">

| シリーズ | 番号 | シリーズ | 番号 | シリーズ | 番号 |
| --- | --- | --- | --- | --- | --- |
| グレーズ | 101–106 | アイスガラス | 201–206 | グミ | 301–312 |
| キャンディガラス | 401–406 | アクリル | 501–512 | ゼリー | 601–616 |
| グラデーション | 701–712 | すりガラス | 801–806 | メタル | 901–930 |
| 宝石と陶磁器 | 1001–1012 | 木 | 1101–1106 | ボール | 1201–1210 |
| 透明・きらめき | 1301–1305 | 布と革 | 1401–1412 | スイーツとフルーツ | 1501–1526 |
| 自然 | 1601–1612 | 柄とテック | 1701–1717 | グリッターガラス ✨ | 1801–1810 |
| ハードウェア ✨ | 1901–1924 | 動物 ✨ | 2101–2114 | スモーキーガラス ✨ | 2201–2207 |
| ミラーガラス ✨ | 2301–2309 |  |  |  |  |

✨ は 0.10 の新シリーズ。

すべてのスキンは [Studio のスキンページ](https://boopface.com/demo/?lang=ja#skins)で見られます。`await loadSkins()` で事前に読み込めます。`SKINS`、`SKIN_SERIES`、`SKIN_NAMES` で名前、シリーズ、番号が得られます。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## AI と接続

AI SDK から受け取ったストリームを `connectAgent()` に渡すだけで、考え中、ツール呼び出し、返信、完了、エラーをアバターが自動で表示します。

```js
import { connectAgent } from 'boopface';

const agent = connectAgent(avatar);
for await (const event of agent.track(stream)) {
  // いつも通り返信を表示
}
```

AG-UI、OpenAI（Responses、Realtime、Chat Completions）、Anthropic Messages、Vercel AI SDK、`useChat` の状態に対応。`agent.handle(event)` で 1 件ずつ渡すことも、`agent.handle('thinking')` のように状態を直接渡すこともできます。

| 状態 | 既定の表情 | 状態 | 既定の表情 |
| --- | --- | --- | --- |
| `thinking` | `waiting-spin` | `done` | `success` |
| `tool` | `waiting-wave` | `error` | `failure` |
| `replying` | `idle` | `refused` | `refuse` |
| `approval` | `wary` | `cancelled` | `idle` |
| `listening` | `listening` | `speaking` | `speaking` |
| `typing` | `input` | `idle` | `idle` |

表情を変える：

```js
connectAgent(avatar, { actions: { replying: 'input', tool: 'inspect' } });
```

[Studio](https://boopface.com/demo/?lang=ja#agent) のチャットはローカルの模擬で、返信に合わせてアバターの表情が変わる様子を見せるためのものです。実際の AI にはつながっていません。実際の接続は上の数行のとおり、AI SDK が返すストリームを `connectAgent()` に渡すだけです。各形式のつなぎ方は「コード › AI と接続」で確認できます。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 音声会話

音声アシスタントの 1 ターンは、聞く、考える、話すの 3 ステップ。BoopFace には自然につながる表情のセットがあります：

```js
avatar.startListening();                   // ユーザーが話している
avatar.startWaiting({ variant: 'bloom' }); // AI が考えている
avatar.startSpeaking();                    // AI が答えている
avatar.setVoiceLevel(0.6);                 // 任意：音量 0–1
```

**カラフルエフェクト**：聞いているときと話しているときは、色とりどりの光が頭の下から立ちのぼり、考えているときはきらめく色の点に変わります。頭のふちには流れる色の輪。単色の頭でもすべてのスキンでも使え、配色は 8 種類です。

```html
<boop-face voice-look="colorful"></boop-face>
```

```js
avatar.setVoiceLook('ocean'); // 配色を変える
avatar.setVoiceLook(null);    // オフにして標準の見た目に戻す
```

配色：`colorful` レインボー、`ocean` オーシャン、`sunset` サンセット、`forest` フォレスト、`candy` キャンディ、`ice` アイス、`gold` ゴールド、`mono` モノクロ。カラフルエフェクトのコードは初めてオンにしたときに読み込みます。

`connectAgent()` を使うと自動で切り替わります（OpenAI Realtime、ElevenLabs などに対応）。`connectAudio()` にマイクと返答の音声をつなぐと、目が実際の音量に合わせて動きます：

```js
const agent = connectAgent(avatar);
events.onmessage = ({ data }) => agent.handle(JSON.parse(data));
agent.connectAudio({ input: microphone, output: replyAudio });
```

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## React と Vue

React 18 と 19 向けの既製コンポーネントがあり、Next.js などのサーバーレンダリングでもそのまま使えます。

```jsx
import { useRef } from 'react';
import { BoopFace, connectAgent } from 'boopface/react';

export function Avatar() {
  const agent = useRef(null);
  return <BoopFace size={140} skin="301" onReady={avatar => { agent.current = connectAgent(avatar); }} />;
}
```

設定はキャメルケースの props（`eyeColor`、`headShape`、`autoSleep` …）、イベントは `onFaceState` と `onActionState`、`ref` は `<boop-face>` 要素そのもので、すべてのメソッドを呼べます。ライト版を使うときは、アプリの最初に `import 'boopface/lite'` を一度書いてください。

Vue 3 では `vite.config.js` でカスタム要素を宣言します：

```js
vue({ template: { compilerOptions: { isCustomElement: tag => tag === 'boop-face' } } })
```

ビルド不要で開くだけで動くサンプル：[`react.html`](../examples/react.html)、[`vue.html`](../examples/vue.html)、[`basic.html`](../examples/basic.html)。コンポーネントは `face-state`（表示の状態）と `action-state`（アクションの開始と終了）イベントを発行します。スクリーンリーダー向けの例は [`accessibility.html`](../examples/accessibility.html) にあります。TypeScript の型定義を同梱しています。

<a id="boopface-embedded"></a>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## BoopFace Embedded 組み込み版

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded 組み込み版：ESP32、STM32、Raspberry Pi Pico のボード画面で動く同じ目の表情">
</p>

同じ目の表情が、ロボットや開発ボードの画面で動きます。小さな C++11 エンジンで 41 の表情。ファームウェアのサンプルは ESP32、ESP32-S3、ESP32-C3、STM32、Raspberry Pi Pico の 62 種類のボードと画面の組み合わせに対応（丸型・角型 TFT、横長画面、AMOLED、モノクロ OLED）。

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="BoopFace Embedded Studio：ボード画面上の目、表情ボタン、画面リスト" width="100%">

1. **プレビュー**：[オンラインシミュレーター](https://boopface.com/hardware/?lang=ja)は同じエンジンで 58 種類の画面を再現するので、ボードがなくても確認できます。
2. **書き出し**：レイアウト、色、フレームレートを調整し、「ファームウェア」タブで「ファイルを保存」を押して、`eyes_settings.h` を完全なプロジェクトの `embedded/examples/arduino/`（`main.cpp` の隣）に置いてビルドします。Arduino ライブラリの ZIP にはこれらのファイルは入っていません。[手順](../embedded/README.ja.md#シミュレーターで調整してそのままボードへ)をご覧ください。
3. **インストール**：Arduino IDE では[リリースページ](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)の `BoopFace-Embedded-0.2.3.zip` を追加、PlatformIO では `lib_deps = cxlab/BoopFace@^0.2.3` を使います。

```cpp
#include <BoopFace.h>
boopface::Eyes eyes;
uint8_t pixels[4800]; // 240 x 160、1 ビットのピクセル

boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }
void loop()  { if (eyes.update(millis())) { /* eyes.data() を画面に送る */ } }
// eyes.play("success", millis());
```

実験版：すべての構成は CI でビルドできますが、実機での確認はまだすべては済んでいません。[実機レポート](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml)を歓迎します。詳しくは[組み込み版ドキュメント](../embedded/README.ja.md)へ。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## その他

- **Agent Robot Avatar からのアップグレード**：0.8 で改名、使い方は同じです。`npm uninstall agent-robot-avatar && npm install boopface` だけで済み、旧タグ `<agent-robot-avatar>` は 1.0 まで使えます。
- **互換性**：ES Modules、Custom Elements、Web Animations に対応したモダンブラウザ。自動テストは Chromium、Firefox、WebKit で実行しています。
- **バージョン**：**Web 版 v0.10.3**、組み込み版 v0.2.3（実験版）。1.0 までは API を慎重に進化させます。
- **作品紹介**：[コミュニティの作品](../SHOWCASE.md)、[作品を投稿する](https://github.com/CX-ArtLab/BoopFace/issues/new?template=showcase-submission.yml)。
- **コントリビュート**：Issue と Pull Request を歓迎します。まず [`CONTRIBUTING.md`](../CONTRIBUTING.md) をお読みください。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## ライセンスとキャラクター

コードは [MIT License](../LICENSE) で、アプリでの利用、改変、配布ができます。BoopFace のキャラクター、外見、名前、ビジュアルアイデンティティは CX ArtLab のオリジナルデザインです。MIT License はその所有権を移すものではなく、他者のオリジナルキャラクターやブランドとして示す権利も与えません。

BoopFace は独立したオープンソースプロジェクトであり、いかなる AI プラットフォームやブランドとも提携しておらず、公式な承認も受けていません。製品名は利用場面の説明のためにのみ記載しています。

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## コーヒーをごちそうする

このプロジェクトが役に立ったら、コーヒーを一杯ごちそうしていただけます。

<a href='https://ko-fi.com/P0E625WIOI' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi6.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
