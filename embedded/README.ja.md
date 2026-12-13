# BoopFace Embedded 組み込み版

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English・API の完全な説明](README.md) · [メインプロジェクトへ戻る](../docs/README.ja.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded：同じ目の表情が ESP32、STM32、Raspberry Pi Pico のいろいろな画面で動く">
</p>

**小さな画面のための、表情豊かなロボットの目。** 41 種類の表情がなめらかに切り替わり、待機中は自分でまばたきし、あたりを見回します。ESP32、ESP32-S3、ESP32-C3、STM32、Raspberry Pi Pico（RP2040） に対応し、丸型・四角・横長の画面、AMOLED、モノクロ OLED で使えます。MIT ライセンスで商用も無料です。

**配線する前に動きを見る：[オンラインシミュレーター](https://boopface.com/hardware/?lang=ja)。** ブラウザで動いているのはこの C++ エンジンそのもの。58 種類の画面を切り替えられ、ボードはいりません。

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="組み込み版シミュレーター：ボードの画面に映る目、表情ボタン、画面リスト" width="100%">

## すぐに試す

**インストール**（どれか一つ）

- **Arduino IDE**：ライブラリマネージャーで **BoopFace Embedded** を検索。
- **PlatformIO**：`platformio.ini` に `lib_deps = cxlab/BoopFace@^0.2.3` を追加。
- **ZIP**：[リリースページ](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)からダウンロードし、「スケッチ → ライブラリをインクルード → .ZIP 形式のライブラリをインストール」で追加。

**1 分で試す**：「ファイル → スケッチ例 → BoopFace Embedded」を開きます。

- **SerialEyes** は画面がいりません。シリアルモニターに文字で目を描きます。
- **OledSSD1306** は 0.96 インチ 128×64 の I²C OLED で動きます（先に Adafruit SSD1306 ライブラリを入れてください）。

シリアルモニターを 115200 bps、「改行」に設定し、`success`、`love`、`dizzy` などの表情名を入力すると切り替わります。

**自分のプログラムに組み込む**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160、1 ピクセル 1 ビット
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // pixels を画面ドライバーに渡す
  }
}

// 自分のイベントで表情を動かす：
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

目は自分でまばたきし、あたりを見回します。プログラムは「何が起きたか」を伝えるだけで、表情は任せられます。カメラや距離センサーがあれば `eyes.lookAt(x, y)` でそちらを向かせ、`eyes.lookAt(0, 0)` でまた自分で見回すようにします。コアは Arduino に依存しません。時間、画像バッファ、画面ドライバーはプログラム側で用意します。

## 41 種類の表情

| 種類 | 動作名 |
| --- | --- |
| 日常 | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| 反応 | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| 待機 | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| 音声 | `listening` `speaking` |
| 個性 | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| 0.2.3 の新しい表情 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## いまの状態

実験版です。62 通りのボードと画面の組み合わせはすべて自動チェックでコンパイルできていますが、まだすべてを実機で確かめてはいません。自分のボードで動かしたら、「動いた」の一言でもかまわないので[実機検証レポート](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml)を送ってください。

この版が描くのは目だけです：表情、まばたき、見回し、視線、待機、スリープと起床。Web 版の頭、アンテナ、ドラッグ、つまみ、マウス追従は含みません。シミュレーターは 10 言語に対応し、書き出す設定のコメントも選んだ言語になります。

## 対応ボードと画面

表情のコアは独立した C++11 ライブラリで、ESP32、Arduino、ブラウザ、特定の画面ドライバーに依存せず、内部でヒープを確保しません。ESP32 と Raspberry Pi Pico が最初の参照実装で、ほかのマイコンでも表示アダプターを書けば使えます。

下の各行は `platformio.ini` のビルド環境で、全部で 62 個あり、どれも CI でビルドできています。「状態」の列は**ビルド確認済み**と**実機で検証済み**を分けています。いまはすべてビルド確認のみで、実機で確かめたものはまだありません。実機検証レポートが届いたら「実機で検証済み ✓」に変えます。

**汎用画面モジュール（自分で配線）**（ESP32-S3-DevKitC-1、配線は下記）

| ビルド環境 | 画面 | 状態 |
| --- | --- | --- |
| `esp32-s3-st7789` | ST7789 1.3″ / 1.54″, 240×240 | ビルド確認済み |
| `esp32-s3-st7789-240x280` / `-240x320` | ST7789V2 1.69″ 240×280 / ST7789 2.0″ 240×320 | ビルド確認済み |
| `esp32-s3-st7789-240x135` / `-320x240` | ST7789 1.14″ / 2.0″, 横向き | ビルド確認済み |
| `esp32-s3-st7735-128x160` / `-160x80` | ST7735 1.8″ / 0.96″ | ビルド確認済み |
| `esp32-s3-gc9a01` | GC9A01 1.28″ 丸型, 240×240 | ビルド確認済み |
| `esp32-s3-ili9341` | ILI9341 2.4″ / 2.8″, 320×240 横向き | ビルド確認済み |
| `esp32-s3-st7796` | ST7796S 3.5″ / 4.0″, 480×320 横向き | ビルド確認済み |
| `esp32-s3-ili9488` | ILI9488 3.5″, 480×320 | ビルド確認済み |
| `esp32-ssd1306` / `-128x32` | SSD1306 0.96″ 128×64 / 0.91″ 128×32, I²C, ESP32 Dev Module | ビルド確認済み |
| `esp32-sh1106` | SH1106 1.3″ 128×64, I²C, ESP32 Dev Module | ビルド確認済み |
| `esp32-c3-ssd1306` | SSD1306 0.96″, ESP32-C3 SuperMini (SDA GPIO8, SCL GPIO9) | ビルド確認済み |
| `xiao-s3-ssd1306` | Seeed XIAO ESP32S3 + 拡張ボードの 0.96″ OLED | ビルド確認済み |

**xiaozhi AI と中国の AI 開発ボード**

| ビルド環境 | ボード | 状態 |
| --- | --- | --- |
| `lckfb-szp-s3` | LCKFB SZPI ESP32-S3 (立創・実戦派, ST7789 2.0″ 320×240) | ビルド確認済み |
| `lckfb-szp-c3` | LCKFB SZPI ESP32-C3 (同じ 2.0″ 画面) | ビルド確認済み |
| `atk-dnesp32s3` | ALIENTEK DNESP32S3 (正点原子) + 2.4″ SPI 液晶（ATK-MD0240） | ビルド確認済み |
| `xiaozhi-bread-oled` / `-128x32` | xiaozhi AI ブレッドボード版（ESP32-S3 + SSD1306、SDA GPIO41、SCL GPIO42） | ビルド確認済み |
| `xingzhi-cube-154` | Xingzhi Cube 1.54″ (星智) | ビルド確認済み |
| モジュールと共通 | xiaozhi AI ブレッドボード + ST7789 / GC9A01 / ILI9341 カラー画面：モジュールと同じビルドで、ピンはシミュレーターが出力する設定ファイルに入る | ビルド確認済み |

**画面付きボードとキット**（配線不要）

| ビルド環境 | ボード | 状態 |
| --- | --- | --- |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 (GC9A01 丸型) | ビルド確認済み |
| `waveshare-s3-lcd-185` | Waveshare ESP32-S3-Touch-LCD-1.85 (ST77916 360×360 丸型) | ビルド確認済み |
| `waveshare-s3-lcd-169` | Waveshare ESP32-S3-Touch-LCD-1.69 (ST7789V2 240×280) | ビルド確認済み |
| `waveshare-s3-lcd-2` | Waveshare ESP32-S3-Touch-LCD-2 (ST7789T3, 320×240 横向き) | ビルド確認済み |
| `waveshare-s3-lcd-147` | Waveshare ESP32-S3-LCD-1.47 (ST7789 172×320, 横向き) | ビルド確認済み |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 (CO5300 丸型) | ビルド確認済み |
| `jc3636w518` | Guition JC3636W518 (ST77916 1.8″ 360×360 丸型) | ビルド確認済み |
| `jc3248w535` | Guition JC3248W535 (AXS15231B 3.5″ 320×480) | ビルド確認済み |
| `guition-4848s040` | Guition ESP32-4848S040 (86 box, ST7701S 480×480) | ビルド確認済み |
| `cyd-ili9341` | ESP32-2432S028 (CYD, ILI9341 2.8″) | ビルド確認済み |
| `sunton-3248s035` | ESP32-3248S035 (ST7796 3.5″) | ビルド確認済み |
| `t-display-st7789` / `t-display-s3` | LilyGO T-Display / T-Display-S3 | ビルド確認済み |
| `t-display-s3-long` | LilyGO T-Display-S3-Long (AXS15231B 180×640) * | ビルド確認済み |
| `t-display-s3-amoled` | LilyGO T-Display-S3 AMOLED (RM67162 240×536) * | ビルド確認済み |
| `t-qt-pro` | LilyGO T-QT Pro (GC9107 0.85″) | ビルド確認済み |
| `t-rgb-21` | LilyGO T-RGB 2.1″ (ST7701S 480×480 丸型) | ビルド確認済み |
| `xiao-round-display` | Seeed XIAO ESP32S3 + Round Display for XIAO | ビルド確認済み |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | ビルド確認済み |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack Dial / AtomS3 / CoreS3 / StickC Plus2 | ビルド確認済み |
| `m5-core2` / `m5-basic` / `m5-cardputer` | M5Stack Core2 / Core Basic, Gray, Fire / Cardputer | ビルド確認済み |

\* この 2 枚は目の上限 512 ピクセルより幅が広いため、目を半分の解像度で描き、1 点を 2 × 2 で表示します。シミュレーターでも同じ見た目です。

**デスクロボット**

| ビルド環境 | ボード | 状態 |
| --- | --- | --- |
| `esp-sparkbot` | Espressif ESP-SparkBot (ST7789 240×240) | ビルド確認済み |
| `otto-robot` / `otto-robot-camera` | Otto (xiaozhi), 標準版 / カメラ版 | ビルド確認済み |
| `electron-bot` | ElectronBot (xiaozhi, GC9A01 丸型) | ビルド確認済み |

**Raspberry Pi Pico / RP2040 と STM32**

| ビルド環境 | ボード | 状態 |
| --- | --- | --- |
| `pico-st7789` | Raspberry Pi Pico + ST7789 240×240 | ビルド確認済み |
| `pico-lcd-13` / `pico-lcd-114` | Pico + Waveshare Pico-LCD-1.3 / Pico-LCD-1.14 (Pico に直接挿す) | ビルド確認済み |
| `pico-ssd1306` | Pico + SSD1306 0.96″ (SDA GP4, SCL GP5) | ビルド確認済み |
| `rp2040-lcd-128` | Waveshare RP2040-LCD-1.28 (GC9A01 丸型) | ビルド確認済み |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE + ST7789 240×240, Arduino ヘッダーに接続 | ビルド確認済み |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE + SSD1306 | ビルド確認済み |

**カスタムハードウェア**：`custom-esp32s3`、`custom-esp32`、`custom-esp32c3`。一覧にない画面でも、ドライバー IC が ST7789、ST7735、GC9A01、ILI9341、ST7796、ILI9488（SPI）か SSD1306、SH1106（I²C）なら、シミュレーターの「ファームウェア → ボードと配線」でマイコン、ドライバー、ピンを選び、設定ファイルを出力してこの 3 つのどれかでビルドできます。各ドライバーは CI でビルド確認済みですが、入力したピンと設定が正しいかは実機で試すまでわかりません。

各構成の画面ドライバーは `examples/arduino/boards.h` にそれぞれ短いブロックとしてあり、メインプログラムは共通です。ピンはメーカーの資料とサンプルに従っています：Waveshare、立創（LCKFB）、LilyGO の公式サンプル、Arduino_GFX 同梱のボード設定（T-RGB、86 パネル、BOX-3、JC3636W518、JC3248W535、T-Display-S3-Long / AMOLED、T-QT Pro、ESP32-3248S035）、ESPHome のデバイスページ（AMOLED 1.75）、オープンソースの xiaozhi-esp32 ファームウェアのボードファイル（立創実戦派、ALIENTEK、xiaozhi ブレッドボード、Xingzhi Cube、Otto、ElectronBot、ESP-SparkBot）。Waveshare 1.85″ 丸型には 2 種類のパネルがあり、ファームウェアは Waveshare のサンプルと同じくパネル ID を読んで初期化シーケンスを選びます。実機で確認したい点：ST7735 には複数の版があります（画像がずれるときは `INITR_GREENTAB` を試してください）。AMOLED は列オフセットの微調整が要ることがあります。T-RGB は版によって初期化シーケンスが違います。目は黒地に白なので、赤と青の順序が逆でも見た目は変わりません。実機で動かしたら「実機検証レポート」の Issue を送ってください。シミュレーターに「コミュニティで実機検証済み」と表示します。
**この版はまだ実機でテストしていません。ビルドが通ることや PC 上のテストは、画面の配線、実際のフレームレート、デバイス上の見た目を保証するものではありません。** Web 版と組み込み版は表情の名前とデザインを共有しますが、描画は別々です。組み込み版は元の形状を 20 ミリ秒ごとにサンプリングして補間し、目の動きとタイミングを保っています。頭、アンテナ、頭の輪郭による切り抜きは描かず、低解像度では縁にピクセル化の差が出ます。

## ハードウェアなしで、まず PC で確認

ブラウザで[オンラインシミュレーター](https://boopface.com/hardware/?lang=ja)を開きます。開発ボード、Python、Node.js、コンパイラーは不要です。

**同じ組み込み C++ ソースを WebAssembly にコンパイルしたもの**で、Web デモや別の JavaScript アニメーションではありません。41 の動作（0.1 の 18 種に、0.2 で Web 版 0.9 から加わったお辞儀、観察、考える、ウインク、ドヤ顔、目が回る、弾むなど 13 種と、音声キットの聞く・話す、0.2.3 で加わった飛ぶ・くしゃみ・リズムなど 8 種を加えたもの）、自動巡回、一時停止とコマ送り、視線の方向、5 グループ（丸型、角型、横長、開発キット、OLED）58 種の画面プリセット、幅と高さ 16–512 のカスタム解像度に対応します。目は既定で角が丸く、`setRoundEyes(false)` で直角に戻ります。全体表示か切り抜いて埋めるか、拡大縮小、オフセット、円形の切り抜きを設定できます。ブラウザの出力は、実機の配線、ドライバー、リフレッシュレート、性能のテストの代わりにはなりません。

## シミュレーターで調整して、そのままボードへ

シミュレーターで目を好みに調整すれば、コードを書き換えずに同じ設定でファームウェアをビルドできます。この方法には**プロジェクト一式のフォルダー**（`embedded/` が入っているもの）が必要です。[GitHub のページ](https://github.com/CX-ArtLab/boopface)で *Code → Download ZIP* を選ぶか、`git clone` してください。Arduino ライブラリの ZIP には `.ino` のサンプルしか入っていません。

1. シミュレーターを開いて画面を選びます。「ファームウェア」タブの「ボードと配線」でボードを選ぶと、配線表が出ます。一覧にない画面は「カスタム」を選び、そこでドライバーとピンを入れます。
2. レイアウト、色、フレームレート、まばたき、切り替えを調整します。画面を回して取り付ける場合は 90° 回転を設定します。
3. 「ファームウェア」タブの `eyes_settings.h` のページに戻り、「設定ファイルをダウンロード」を押します（「コピー」して `eyes_settings.h` として保存してもかまいません）。
4. ファイルをプロジェクトフォルダーの `embedded/examples/arduino/` の `main.cpp` の隣に置きます。
5. [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html) をインストールし、プロジェクトの一番上のフォルダー（`embedded` が見える階層）でターミナルを開いて、ページに表示される「ビルドコマンド」を実行します。例：`pio run -d embedded -e esp32-s3-st7789 -t upload`。

**Arduino IDE の場合**：ZIP でライブラリをインストールし（スケッチ → ライブラリをインクルード → .ZIP 形式のライブラリをインストール）、「ファイル → スケッチ例 → BoopFace Embedded」の SerialEyes か OledSSD1306 を開きます。この 2 つのサンプルは `eyes_settings.h` を読みません。シミュレーターで調整した設定を使うには、上の手順に従ってください。

| `eyes_settings.h` の設定 | シミュレーターの項目 |
| --- | --- |
| `EYES_MAX_FPS`、`EYES_AUTO_BLINK`、`EYES_IDLE_GAZE`、`EYES_TRANSITION_MS` | フレームレート上限、まばたき、きょろきょろ、切り替え |
| `EYES_FIT_COVER`、`EYES_ZOOM`、`EYES_OFFSET_X`、`EYES_OFFSET_Y` | レイアウト：全体表示か埋めるか、大きさ、位置 |
| `EYES_INK_RGB`、`EYES_BACKGROUND_RGB` | 目と背景の色、または選んだ配色（カラー画面のみ） |
| `EYES_TURN` | 画面を 90° 回転。目が上下逆なら `3` を `1` に変更 |
| `EYES_FULL_PANEL` | 1.3 インチ角型の参照画面で、中央の 240×160 ではなく画面全体を使う |
| `EYES_PIN_SCK`、`EYES_PIN_SDA` などの `EYES_PIN_*` | 選んだボード（xiaozhi ブレッドボードなど）またはカスタムハードウェアのピン |
| `EYES_CUSTOM_DRIVER`、`EYES_PANEL_W`、`EYES_PANEL_H`、`EYES_ROTATION` | カスタムハードウェアのドライバー、画面サイズ、向き |

このファイルがなければファームウェアは既定の設定を使い、git にもコミットされません。視線追従にはボードにカメラや距離センサーが必要なので書き出しには含まれません。ライブラリの `GazeTracker`（`lib/BoopFace/src/BoopFaceGaze.h`）がセンサーから得た目標位置を受け取ります。

## 配線

以下は GPIO 番号で、ピンヘッダーの物理的な番号ではありません。ロジックレベルと電源が 3.3 V 対応で、CS/DC/RST が出ている画面モジュールを使ってください。画面付きの開発ボードは回路図に合わせて設定を変更します。

| ST7789 のピン | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13（PA5） |
| MOSI / SDA | GPIO11 | GP19 | D11（PA7） |
| CS | GPIO10 | GP17 | D10（PB6） |
| DC | GPIO9 | GP20 | D9（PC7） |
| RST / RES | GPIO8 | GP21 | D8（PA9） |
| VCC | 3.3 V | 3.3 V | 3V3 |
| GND | GND | GND | GND |

MISO は接続しません。バックライトは画面モジュールの説明に従って配線してください。サンプルはバックライトのピンを制御しません。

xiaozhi AI のブレッドボード版（xiaozhi-esp32 の bread-compact-wifi-lcd）のカラー画面の配線：SCK → GPIO21、MOSI → GPIO47、CS → GPIO41、DC → GPIO40、RST → GPIO45、バックライト → GPIO42。シミュレーターで画面を選び、ボードに「xiaozhi ブレッドボード」を選ぶと、ダウンロードした設定ファイルにこのピンが入ります。ビルドコマンドは通常のモジュールと同じです。

ESP32 の OLED サンプル：SDA → GPIO21、SCL → GPIO22、VCC → 対応モジュールの 3.3 V、GND → GND。モジュールのアドレスが異なる場合は `0x3C` を変更します。

STM32 Black Pill の OLED：SDA → PB7、SCL → PB6。USB ケーブルで DFU モードでアップロードし（BOOT0 を押したまま NRST を一度押す）、シリアルコマンドも同じ USB ケーブルで送ります。NUCLEO はボード上の ST-LINK の USB ポートでアップロードとシリアル通信を行います。

## ビルドと使い方

PlatformIO をインストールし、プロジェクトのルートで対応するコマンドを実行します：

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

シミュレーターで調整した設定でビルドするには、[シミュレーターで調整して、そのままボードへ](#シミュレーターで調整してそのままボードへ)をご覧ください。

どのボードも同じ表情ライブラリを使い、違うのは画面ドライバーの小さな部分だけです。プロジェクトをすっきりさせたい場合は、`platformio.ini` にある自分のボードの `[env:...]` と、`examples/arduino/boards.h` の該当ブロックだけを残し、ほかは削除してかまいません。

自分のボードと配線に合った環境だけをアップロードします。例：

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

シリアルで英語の動作名を改行付きで送ります：

- `love`：ハート。
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`：新しい動作に置き換わるまで続く待機（回転、回り込み、波、花、十字、丸と角）。
- `listening` / `speaking`：音声キットの聞く・話す。新しい動作まで続きます。プログラムから `setVoiceLevel()` で音量を渡せます。
- `success` / `failure`：タスクの成功・失敗。
- `wary` / `inspect` / `angry` / `refuse`：警戒、点検、怒り、拒否。
- `sleep` / `wake`：眠る、起きる。
- `gaze -0.5 0.2`：プログラムから視線の方向を指定します。座標の範囲は `[-1,1]`。視線の幅は `EyesConfig::gazeRange`（実行中は `setGazeRange()`）で決まります。`Small` は元の 8 × 6、`Medium`（既定）は 20 × 18 で表情エリアの端まで、`Large` は 30 × 21 で少し端を越えます。端に近づくと Web 版と同じ式で目が細く内側に寄り、横を向いているように見えます。視線が中央なら 3 段階とも同じ表示です。
- `look off` / `look on`：待機中は、ときどき自分であたりを見回します（既定でオン。`EyesConfig::idleGaze`、実行中は `setIdleGaze()`）。`look off` で正面を見たままにします。`gaze` で中央以外の方向を指定するとプログラムが引き継いで保ち、`gaze 0 0` で見回しに戻します。
- `demo`：すべての動作を順に再生します。有効な手動の動作で巡回は止まります。
- `reset`：待機に戻ります。
- `help`：コマンドの一覧。

ほかに `idle`、`bored`、`input`、`affirm`、`surprise`、`random`、0.2 で追加された `observe`、`think`、`ponder`、`bow`、`shake`、`wink`、`smug`、`bounce`、`smug-bounce`、`dizzy` があります。0.5 の旧名（`send`、`warning`、`blocked`、`error` など）は 1.0 まで使えます。対応表は英語の説明をご覧ください。

0.2.3 で追加：`fly-left`、`fly-right`、`fly-up`、`fly-down`、`sneeze`、`puppy-eyes`、`doze`、`beat`。Web 版 0.10 の新しい表情と同じです。

## 自分のデバイスに組み込む

ライブラリは `embedded/lib/BoopFace` にあります。Arduino ではこのディレクトリを自分の `libraries` にコピーするか、[組み込み版のリリースページ](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)から `BoopFace-Embedded-0.2.3.zip` をダウンロードし、「スケッチ → ライブラリをインクルード → .ZIP 形式のライブラリをインストール」で追加します。Arduino ライブラリマネージャーで **BoopFace Embedded** を検索してインストールすることもできます。そのほかの C++11 環境ではライブラリの `src` ディレクトリをそのままコンパイルします。

[PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) には `cxlab/BoopFace` が登録されています。`platformio.ini` の環境に追加します：

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

ライブラリには Arduino IDE のサンプルが 2 つあり、「ファイル → スケッチ例 → BoopFace Embedded」にあります。**SerialEyes** はシリアルモニターに文字で目を描くので画面は不要です。**OledSSD1306** は 0.96 インチ 128×64 I²C OLED で動きます（先に Adafruit SSD1306 ライブラリをインストール）。どちらもシリアルモニターに動作名を入力すると再生します。CI で ESP32 と RP2040 向けにビルドしています。

描画のコアには Adafruit ライブラリは不要で、必要なのはサンプルの表示ドライバーだけです。

あなたのプログラムは、増え続けるミリ秒の時刻を渡し、`eyes.update(nowMs)` を呼び、新しく作られたビットマップを画面ドライバーに渡します。32 ビットのカウンターの巻き戻りに対応しています。複数のクロックを混ぜたり、複数のタスクから保護なしに同じインスタンスを操作したりしないでください。

240×160 の目のキャンバスは 4,800 バイト、TFT サンプルは色変換用の行バッファーにさらに 480 バイト必要です。128×64 のキャンバスは 1,024 バイトで、OLED ドライバーは自分の表示バッファーも持ちます。これらにシステム、ドライバー、ほかのインスタンスのメモリは含まれません。元の動作の読み取り専用の形状テーブルがフラッシュを約 80 KB 使い、ヒープは確保しません。サンプルの上限は 25 FPS で、実際のフレームレートは実測が必要です。

出力は行ごと、各バイトの上位ビットから並ぶ 1 ビットのビットマップで、各行はバイト単位に切り上げられます。SSD1306 のネイティブなページ形式ではなく、サンプルではドライバーの `drawBitmap()` で変換しています。色はホストプログラムが割り当てるので、白黒 OLED にもカラー画面での目の色変更にも使えます。

実行中に `setTiming(maxFps, autoBlink, transitionMs)` でフレームレート、自動まばたき、遷移時間を変えられます。再生中の動作は最初からやり直さず、値の範囲は `begin()` と同じです。`stopWaiting(nowMs)` は待機だけを止め、ほかの動作には影響しません。新しい動作は前の動作をそのまま置き換えます。API の全体は[英語の説明](README.md#actions-and-lifecycle)をご覧ください。

PC でコアを検査：`bash embedded/tools/test-native.sh`（GCC/Clang のアドレスと未定義動作のチェック）。CI は別に 62 の参照構成すべてをコンパイルします。これはコンパイルのみで、実機テストではありません。

**ひとつの製品を、さまざまなプラットフォームへ。表情はプロジェクトそのものに属し、ESP32 はその入り口のひとつです。**
