# BoopFace Embedded 嵌入式裝置版

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English / 完整介面說明](README.md) · [返回主專案](../docs/README.zh-TW.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded：同一套眼睛表情，跑在 ESP32、STM32 和樹莓派 Pico 的各種螢幕上">
</p>

**給小螢幕用的、會做表情的機器人眼睛。** 41 種表情，切換平滑；閒著時自己眨眼、東張西望。支援 ESP32、ESP32-S3、ESP32-C3、STM32 和樹莓派 Pico（RP2040），圓屏、方屏、長條屏、AMOLED 和單色 OLED 都能用。MIT 開源，可免費商用。

**接線之前先看效果：[線上模擬器](https://boopface.com/hardware/?lang=zh-TW)。** 瀏覽器裡跑的就是這份 C++ 引擎，58 種螢幕隨便換，不需要開發板。

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="嵌入式裝置模擬器：開發板螢幕上的眼睛、表情按鈕和螢幕清單" width="100%">

## 快速開始

**安裝**（任選一種）

- **Arduino IDE**：打開程式庫管理員，搜尋 **BoopFace Embedded**。
- **PlatformIO**：在 `platformio.ini` 裡加 `lib_deps = cxlab/BoopFace@^0.2.3`。
- **壓縮包**：從[釋出頁](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)下載，用「草稿碼 → 匯入程式庫 → 加入 .ZIP 程式庫」安裝。

**一分鐘試用**：打開「檔案 → 範例 → BoopFace Embedded」。

- **SerialEyes** 不需要螢幕，直接在序列埠監控視窗裡用字元畫出眼睛。
- **OledSSD1306** 跑在 0.96 吋 128×64 的 I²C OLED 上（先裝 Adafruit SSD1306 程式庫）。

序列埠監控視窗設成 115200 鮑率、「換行」結尾，輸入表情名就能看效果，比如 `success`、`love`、`dizzy`。

**寫進自己的程式**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160，每個像素 1 位元
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // 把 pixels 交給你的螢幕驅動
  }
}

// 用你自己的事件帶動表情：
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

眼睛會自己眨眼、東張西望。你的程式只需要說「發生了什麼」，表情交給它。接了攝影機或距離感測器，用 `eyes.lookAt(x, y)` 讓眼睛看過去，`eyes.lookAt(0, 0)` 讓它重新自己張望。核心不依賴 Arduino：時間、畫布和螢幕驅動由你的程式提供。

## 全部 41 種表情

| 類別 | 動作名 |
| --- | --- |
| 日常 | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| 回饋 | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| 等待 | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| 語音 | `listening` `speaking` |
| 個性 | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| 0.2.3 新增 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## 現在的狀態

實驗版。62 種開發板和螢幕的組合都在自動檢查裡編譯通過，但還沒有全部在實物上測過。如果你在自己的板子上跑過，哪怕只說一句「能用」，也歡迎提交[實機驗證報告](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml)。

這個版本只畫眼睛：表情、眨眼、東張西望、注視、等待和睡眠喚醒。網頁版的頭部、天線、拖動、擠壓和滑鼠跟隨不包含在內。模擬器支援十種語言，匯出的設定註釋跟隨所選語言。

## 支援的開發板和螢幕

表情核心是獨立的 C++11 庫，不依賴 ESP32、Arduino、瀏覽器或具體螢幕驅動，內部不分配堆記憶體。ESP32 和樹莓派 Pico 是首批參考接入，其他控制器可編寫自己的顯示適配。

下面每一行是 `platformio.ini` 裡的一個構建環境，共 62 個，都在 CI 裡編譯通過。「狀態」一欄區分**編譯通過**和**實機驗證**：目前全部是編譯通過，還沒有一塊在實物上驗證過；收到實機驗證報告後會改成「實機驗證 ✓」。

**通用螢幕模組，自己接線**（ESP32-S3-DevKitC-1，接線見下方）

| 構建環境 | 螢幕 | 狀態 |
| --- | --- | --- |
| `esp32-s3-st7789` | ST7789 1.3″ / 1.54″, 240×240 | 編譯通過 |
| `esp32-s3-st7789-240x280` / `-240x320` | ST7789V2 1.69″ 240×280 / ST7789 2.0″ 240×320 | 編譯通過 |
| `esp32-s3-st7789-240x135` / `-320x240` | ST7789 1.14″ / 2.0″, 橫屏 | 編譯通過 |
| `esp32-s3-st7735-128x160` / `-160x80` | ST7735 1.8″ / 0.96″ | 編譯通過 |
| `esp32-s3-gc9a01` | GC9A01 1.28″ 圓屏, 240×240 | 編譯通過 |
| `esp32-s3-ili9341` | ILI9341 2.4″ / 2.8″, 320×240 橫屏 | 編譯通過 |
| `esp32-s3-st7796` | ST7796S 3.5″ / 4.0″, 480×320 橫屏 | 編譯通過 |
| `esp32-s3-ili9488` | ILI9488 3.5″, 480×320 | 編譯通過 |
| `esp32-ssd1306` / `-128x32` | SSD1306 0.96″ 128×64 / 0.91″ 128×32, I²C, ESP32 Dev Module | 編譯通過 |
| `esp32-sh1106` | SH1106 1.3″ 128×64, I²C, ESP32 Dev Module | 編譯通過 |
| `esp32-c3-ssd1306` | SSD1306 0.96″, ESP32-C3 SuperMini (SDA GPIO8, SCL GPIO9) | 編譯通過 |
| `xiao-s3-ssd1306` | Seeed XIAO ESP32S3 + 擴充板上的 0.96″ OLED | 編譯通過 |

**小智 AI 與國產 AI 開發板**

| 構建環境 | 開發板 | 狀態 |
| --- | --- | --- |
| `lckfb-szp-s3` | LCKFB SZPI ESP32-S3 (立創·實戰派, ST7789 2.0″ 320×240) | 編譯通過 |
| `lckfb-szp-c3` | LCKFB SZPI ESP32-C3 (同款 2.0″ 屏) | 編譯通過 |
| `atk-dnesp32s3` | ALIENTEK DNESP32S3 (正點原子) + 2.4″ SPI 屏（ATK-MD0240） | 編譯通過 |
| `xiaozhi-bread-oled` / `-128x32` | 小智 AI 麵包板版（ESP32-S3 + SSD1306，SDA GPIO41，SCL GPIO42） | 編譯通過 |
| `xingzhi-cube-154` | Xingzhi Cube 1.54″ (星智) | 編譯通過 |
| 與模組共用構建 | 小智 AI 麵包板接 ST7789 / GC9A01 / ILI9341 彩屏：用對應模組的構建，腳位寫在模擬器匯出的設定檔裡 | 編譯通過 |

**帶螢幕開發板與套件**（螢幕在板上，不用接線）

| 構建環境 | 開發板 | 狀態 |
| --- | --- | --- |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 (GC9A01 圓屏) | 編譯通過 |
| `waveshare-s3-lcd-185` | Waveshare ESP32-S3-Touch-LCD-1.85 (ST77916 360×360 圓屏) | 編譯通過 |
| `waveshare-s3-lcd-169` | Waveshare ESP32-S3-Touch-LCD-1.69 (ST7789V2 240×280) | 編譯通過 |
| `waveshare-s3-lcd-2` | Waveshare ESP32-S3-Touch-LCD-2 (ST7789T3, 320×240 橫屏) | 編譯通過 |
| `waveshare-s3-lcd-147` | Waveshare ESP32-S3-LCD-1.47 (ST7789 172×320, 橫屏) | 編譯通過 |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 (CO5300 圓屏) | 編譯通過 |
| `jc3636w518` | Guition JC3636W518 (ST77916 1.8″ 360×360 圓屏) | 編譯通過 |
| `jc3248w535` | Guition JC3248W535 (AXS15231B 3.5″ 320×480) | 編譯通過 |
| `guition-4848s040` | Guition ESP32-4848S040 (86 box, ST7701S 480×480) | 編譯通過 |
| `cyd-ili9341` | ESP32-2432S028 (CYD, ILI9341 2.8″) | 編譯通過 |
| `sunton-3248s035` | ESP32-3248S035 (ST7796 3.5″) | 編譯通過 |
| `t-display-st7789` / `t-display-s3` | LilyGO T-Display / T-Display-S3 | 編譯通過 |
| `t-display-s3-long` | LilyGO T-Display-S3-Long (AXS15231B 180×640) * | 編譯通過 |
| `t-display-s3-amoled` | LilyGO T-Display-S3 AMOLED (RM67162 240×536) * | 編譯通過 |
| `t-qt-pro` | LilyGO T-QT Pro (GC9107 0.85″) | 編譯通過 |
| `t-rgb-21` | LilyGO T-RGB 2.1″ (ST7701S 480×480 圓屏) | 編譯通過 |
| `xiao-round-display` | Seeed XIAO ESP32S3 + Round Display for XIAO | 編譯通過 |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | 編譯通過 |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack Dial / AtomS3 / CoreS3 / StickC Plus2 | 編譯通過 |
| `m5-core2` / `m5-basic` / `m5-cardputer` | M5Stack Core2 / Core Basic, Gray, Fire / Cardputer | 編譯通過 |

\* 這兩塊螢幕寬過 512 像素（眼睛引擎的上限），眼睛按一半解析度繪製，每個點放大 2 倍顯示，模擬器裡看到的就是這個效果。

**桌面機器人**

| 構建環境 | 開發板 | 狀態 |
| --- | --- | --- |
| `esp-sparkbot` | Espressif ESP-SparkBot (ST7789 240×240) | 編譯通過 |
| `otto-robot` / `otto-robot-camera` | Otto (xiaozhi), 標準版 / 攝影機版 | 編譯通過 |
| `electron-bot` | ElectronBot (xiaozhi, GC9A01 圓屏) | 編譯通過 |

**樹莓派 Pico / RP2040 和 STM32**

| 構建環境 | 開發板 | 狀態 |
| --- | --- | --- |
| `pico-st7789` | Raspberry Pi Pico + ST7789 240×240 | 編譯通過 |
| `pico-lcd-13` / `pico-lcd-114` | Pico + Waveshare Pico-LCD-1.3 / Pico-LCD-1.14 (直接插在 Pico 上) | 編譯通過 |
| `pico-ssd1306` | Pico + SSD1306 0.96″ (SDA GP4, SCL GP5) | 編譯通過 |
| `rp2040-lcd-128` | Waveshare RP2040-LCD-1.28 (GC9A01 圓屏) | 編譯通過 |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE + ST7789 240×240, 接在 Arduino 排針上 | 編譯通過 |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE + SSD1306 | 編譯通過 |

**自訂硬體**：`custom-esp32s3`、`custom-esp32`、`custom-esp32c3`。沒收錄的螢幕，只要驅動晶片是 ST7789、ST7735、GC9A01、ILI9341、ST7796、ILI9488（SPI）或 SSD1306、SH1106（I²C），就可以在模擬器「韌體 → 開發板與接線」裡選主控、驅動和腳位，匯出設定檔後用這三個構建編譯。驅動程式碼在 CI 裡逐個編譯通過；你填的腳位和參數要在實物上試過才算數。

每個配置的螢幕驅動在 `examples/arduino/boards.h` 中各佔一小段，主程式共用。腳位依據廠商資料和例程：微雪、立創、LilyGO 的官方例程，Arduino_GFX 內建的板型配置（T-RGB、86 面板、BOX-3、JC3636W518、JC3248W535、T-Display-S3-Long / AMOLED、T-QT Pro、ESP32-3248S035），ESPHome 裝置庫（AMOLED 1.75），以及開源小智 AI 韌體 xiaozhi-esp32 的板型檔案（立創實戰派、正點原子、小智麵包板、星智 Cube、Otto、ElectronBot、ESP-SparkBot）。微雪 1.85 吋圓屏有兩種面板批次，韌體和微雪例程一樣先讀面板 ID 再選初始化序列。實機上需要留意：ST7735 有多種版本（畫面錯位時可改用 `INITR_GREENTAB`）；AMOLED 可能需要微調列偏移；T-RGB 不同批次的初始化序列不同。眼睛是黑底白色，螢幕的紅藍順序不影響顯示。如果你在實物上執行過，歡迎提交「實機驗證報告」Issue，模擬器裡會標記為「社群已實機驗證」。
**本版尚未進行實機測試。編譯通過和電腦端測試，不代表已經確認螢幕接線、實際幀率或裝置上的顯示效果。** Web 與嵌入式版本共用表情名稱和設計，但採用不同繪製器；嵌入式版每 20 毫秒取樣原版幾何引數並插值，保留原有眼部動作和時間過程；不繪製頭部、天線及頭部輪廓裁切，低解析度邊緣會有畫素化差異。

## 不用硬體，先在電腦上看效果

用瀏覽器開啟[線上模擬器](https://boopface.com/hardware/?lang=zh-TW)，不需要開發板、Python、Node.js 或編譯工具。

它將**同一份嵌入式 C++ 原始碼編譯成 WebAssembly**，不是原 Web Demo 或另一套 JavaScript 動畫。支援 41 種動作（0.1 的 18 種，加上 0.2 跟隨網頁版 0.9 新增的鞠躬、觀察、思考、眨眼、得意、眩暈、彈跳等 13 種，以及語音套件的聆聽和說話，還有 0.2.3 新增的飛、噴嚏、律動等 8 種）、自動輪播、暫停/逐幀、注視方向，以及 58 種螢幕預設（圓屏、方屏、長條屏、開發套件和 OLED 五組）和寬高 16–512 的自定義解析度。眼睛預設是圓角，`setRoundEyes(false)` 恢復直角。可設定完整顯示或裁切鋪滿、縮放、偏移與圓形裁切。命名預設使用對應參考模組的 SVG 外框，保留 PCB、玻璃、安裝孔與排線的不同結構；橫屏、豎屏整板旋轉，自定義解析度使用通用外框。開啟「注視跟隨」後，滑鼠可模擬接近的物體；感應範圍、只看移動物體、跟隨速度和離開後的停留時間在庫介面裡設定，真正的攝像頭或感測器接入由宿主程式提供。暫停只凍結時間，仍可切換動作；慢速播放可用於檢查過渡。瀏覽器輸出不能代替真機接線、驅動、重新整理率和效能測試。

## 在模擬器裡調好，直接用到板子上

在模擬器裡把眼睛調到滿意，不用改程式，就能按同樣的設定編譯韌體。這條路線需要**完整的專案資料夾**（裡面有 `embedded/` 目錄）：在 [GitHub 頁面](https://github.com/CX-ArtLab/boopface) 點 *Code → Download ZIP*，或用 `git clone`。Arduino 函式庫的 ZIP 裡只有 `.ino` 範例，沒有這些檔案。

1. 打開模擬器，選你的螢幕。右邊「韌體」分頁裡的「開發板與接線」可以選開發板，下面是對應的接線表。螢幕沒收錄時，選「自定義」，在這裡填驅動和腳位。
2. 調整佈局、顏色、幀率、眨眼和過渡；螢幕是轉著裝的，就按「旋轉 90°」。
3. 回到「韌體」分頁的 `eyes_settings.h` 頁，點「下載設定檔」（或點「複製」，自己存成 `eyes_settings.h`）。
4. 把檔案放進專案資料夾的 `embedded/examples/arduino/`，和 `main.cpp` 放在一起。
5. 安裝 [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html)，在專案最上層（看得到 `embedded` 資料夾的那一層）打開終端機，執行頁面上的「編譯指令」，例如 `pio run -d embedded -e esp32-s3-st7789 -t upload`。

**用 Arduino IDE**：用 ZIP 安裝函式庫（草稿碼 → 匯入程式庫 → 加入 .ZIP 程式庫），再打開「檔案 → 範例 → BoopFace Embedded」裡的 SerialEyes 或 OledSSD1306。這兩個範例不讀取 `eyes_settings.h`；想用模擬器裡調好的設定，請照上面的步驟走。

| `eyes_settings.h` 裡的設定 | 對應模擬器裡的 |
| --- | --- |
| `EYES_MAX_FPS`、`EYES_AUTO_BLINK`、`EYES_IDLE_GAZE`、`EYES_TRANSITION_MS` | 幀率上限、眨眼、四處張望、打斷過渡 |
| `EYES_FIT_COVER`、`EYES_ZOOM`、`EYES_OFFSET_X`、`EYES_OFFSET_Y` | 佈局：完整顯示或填滿、大小、位置 |
| `EYES_INK_RGB`、`EYES_BACKGROUND_RGB` | 眼睛和底色，或選的配色（只用於彩色屏） |
| `EYES_TURN` | 螢幕旋轉 90°；如果眼睛上下顛倒，把 `3` 改成 `1` |
| `EYES_FULL_PANEL` | 1.3 寸方形參考屏用整塊屏，而不是中間 240×160 |
| `EYES_PIN_SCK`、`EYES_PIN_SDA` 等 `EYES_PIN_*` | 選的開發板（如小智麵包板）或自訂硬體的腳位 |
| `EYES_CUSTOM_DRIVER`、`EYES_PANEL_W`、`EYES_PANEL_H`、`EYES_ROTATION` | 自訂硬體的驅動、螢幕尺寸和方向 |

沒有這個檔案時韌體用預設設定；這個檔案不會被提交到 git。注視跟隨需要板子接攝像頭或距離感測器，所以不在匯出內容裡：庫裡的 `GazeTracker`（`lib/BoopFace/src/BoopFaceGaze.h`）接收感測器給出的目標位置。

## 接線

以下是 GPIO 編號，不是排針的物理序號。使用邏輯電平、電源均相容 3.3 V、且引出 CS/DC/RST 的螢幕模組；帶屏開發板需要按其原理圖修改配置。

| ST7789 引腳 | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13（PA5） |
| MOSI / SDA | GPIO11 | GP19 | D11（PA7） |
| CS | GPIO10 | GP17 | D10（PB6） |
| DC | GPIO9 | GP20 | D9（PC7） |
| RST / RES | GPIO8 | GP21 | D8（PA9） |
| VCC | 3.3 V | 3.3 V | 3V3 |
| GND | GND | GND | GND |

不連線 MISO。背光按螢幕模組說明接線，例程不控制背光引腳。

小智 AI 麵包板版（xiaozhi-esp32 的 bread-compact-wifi-lcd）的彩屏接法：SCK → GPIO21，MOSI → GPIO47，CS → GPIO41，DC → GPIO40，RST → GPIO45，背光 → GPIO42。在模擬器裡選螢幕後，開發板選「小智麵包板」，下載的設定檔裡就有這組腳位；編譯命令和普通模組相同。

ESP32 OLED 例程使用：SDA → GPIO21，SCL → GPIO22，VCC → 相容模組的 3.3 V，GND → GND；若模組地址不同，需要修改 `0x3C`。

STM32 Black Pill 的 OLED：SDA → PB7，SCL → PB6。用 USB 線以 DFU 方式上傳（按住 BOOT0 再按一下 NRST），串列埠命令也走同一根 USB 線。NUCLEO 透過板上 ST-LINK 的 USB 口上傳和收發串列埠。

## 編譯與使用

安裝 PlatformIO，在專案根目錄執行對應命令：

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

想用模擬器裡調好的效果編譯，見[在模擬器裡調好，直接用到板子上](#在模擬器裡調好直接用到板子上)。

所有板子共用同一個表情庫，區別只在螢幕驅動那一小段。想讓自己的專案清爽一些，可以只保留你那塊板子在 `platformio.ini` 裡的 `[env:...]` 配置和在 `examples/arduino/boards.h` 裡的那一段，其他的都可以刪掉。

只上傳與你的開發板和接線匹配的環境。例如：

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

串列埠中傳送英文動作名，末尾加換行：

- `love`：愛心。
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`：持續等待（旋轉、環繞、波動、綻放、十字、方圓），直到新動作替換。
- `listening` / `speaking`：語音套件的聆聽和說話，持續到新動作替換；程式裡可用 `setVoiceLevel()` 傳入音量。
- `success` / `failure`：任務成功或失敗。
- `wary` / `inspect` / `angry` / `refuse`：警惕、審視、生氣、拒絕。
- `sleep` / `wake`：睡眠、喚醒。
- `gaze -0.5 0.2`：由程式明確指定注視方向，座標範圍 `[-1,1]`。注視幅度由 `EyesConfig::gazeRange`（或執行時 `setGazeRange()`）決定：`Small` 為原來的 8 × 6，`Medium`（預設）為 20 × 18，眼睛最遠到表情區域邊緣；`Large` 為 30 × 21，會稍微越過邊緣。眼睛靠近邊緣時按 Web 版公式變窄並向內收，看起來像在轉向側面；眼睛居中時三檔畫面完全相同。
- `look off` / `look on`：閒著時眼睛會隔一會兒自己看看四周（預設開啟，對應 `EyesConfig::idleGaze` 或執行時 `setIdleGaze()`）；`look off` 讓它一直看正前方。`gaze` 指定了非正中的方向後，由程式接管並保持；`gaze 0 0` 交還給它自己東張西望。
- `demo`：輪流播放全部動作；有效的手動動作會退出輪播。
- `reset`：回到待機。
- `help`：列出命令。

完整動作還包括 `idle`、`bored`、`input`、`affirm`（肯定）、`surprise`、`random`，以及 0.2 新增的 `observe`、`think`、`ponder`、`bow`、`shake`、`wink`、`smug`、`bounce`、`smug-bounce`、`dizzy`。0.5 版的舊名字（`send`、`warning`、`blocked`、`error` 等）在 1.0 之前仍可使用，對照關係詳見英文介面說明。

0.2.3 新增：`fly-left`、`fly-right`、`fly-up`、`fly-down`、`sneeze`、`puppy-eyes`、`doze`、`beat`，和網頁版 0.10 的新表情一樣。

## 接入自己的裝置

庫在 `embedded/lib/BoopFace`。Arduino 使用者可將這個目錄複製到自己的 `libraries` 目錄；也可以從[嵌入式釋出頁](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)下載 `BoopFace-Embedded-0.2.3.zip`，用“專案 → 匯入庫 → 新增 .ZIP 庫”安裝。也可以直接在 Arduino 庫管理器裡搜尋 **BoopFace Embedded** 安裝。其他 C++11 平臺可編譯庫的整個 `src` 目錄。

[PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) 已收錄 `cxlab/BoopFace`，在 `platformio.ini` 的環境配置中新增：

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

庫裡帶兩個 Arduino IDE 示例，在“檔案 → 示例 → BoopFace Embedded”下：**SerialEyes** 在串列埠監視器裡用字元畫出眼睛，不需要螢幕；**OledSSD1306** 執行在 0.96 寸 128×64 I²C OLED 上（需先安裝 Adafruit SSD1306 庫）。兩個示例都可以在串列埠監視器裡輸入動作名來播放。CI 會為 ESP32 和 RP2040 編譯它們。

繪製核心不要求安裝 Adafruit 庫，例程中的顯示驅動才需要它們。

你的程式負責提供持續遞增的毫秒時間、呼叫 `eyes.update(nowMs)`，並將新生成的點陣圖交給螢幕驅動。時間支援 58 位計數器迴繞；不要混用多個時鐘，也不要讓多個任務同時無保護地操作同一例項。

240×160 眼睛畫布需要 4,800 位元組，TFT 例程另需 480 位元組顏色轉換行緩衝；128×64 畫布需要 1,024 位元組，OLED 驅動還會擁有自己的顯示緩衝。上述數字不包含系統、驅動和其他例項記憶體；原版動作的只讀幾何表另佔約 80 KB 快閃記憶體，不分配堆記憶體。例程限制最高 25 FPS，實際幀率需要實測。

輸出是按行、每位元組高位優先的 1 位點陣圖，每行向上補齊到整位元組。它不是 SSD1306 原生分頁格式；例程透過驅動的 `drawBitmap()` 轉換。顏色由宿主程式對映，因此可以用於黑白 OLED，也可以在彩屏上設定不同眼睛顏色。

執行中可以呼叫 `setTiming(maxFps, autoBlink, transitionMs)` 修改影格率、自動眨眼和過渡時間，目前動作不會重新開始，取值範圍與 `begin()` 相同。`stopWaiting(nowMs)` 只結束等待，不影響其他動作；新動作會直接取代上一個動作。完整介面見[英文說明](README.md#actions-and-lifecycle)。

在電腦上檢查核心：`bash embedded/tools/test-native.sh`（GCC/Clang 位址與未定義行為檢查）。CI 另外編譯全部 62 個參考設定；這只是編譯，不代表實機測試。

**同一個產品、不同平臺適配：表情屬於專案本身，ESP32 只是其中一個入口。**

