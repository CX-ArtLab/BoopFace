# BoopFace Embedded 嵌入式设备版

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English / 完整接口说明](README.md) · [返回主项目](../docs/README.zh-CN.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded：同一套眼睛表情，跑在 ESP32、STM32 和树莓派 Pico 的各种屏幕上">
</p>

**给小屏幕用的、会做表情的机器人眼睛。** 41 种表情，切换平滑；闲着时自己眨眼、东张西望。支持 ESP32、ESP32-S3、STM32 和树莓派 Pico，圆屏、方屏、长条屏、AMOLED 和单色 OLED 都能用。MIT 开源，可免费商用。

**接线之前先看效果：[在线模拟器](https://boopface.com/hardware/?lang=zh-CN)。** 浏览器里跑的就是这份 C++ 引擎，32 种屏幕随便换，不需要开发板。

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="嵌入式设备模拟器：开发板屏幕上的眼睛、表情按钮和屏幕列表" width="100%">

## 快速开始

**安装**（任选一种）

- **Arduino IDE**：打开库管理器，搜索 **BoopFace Embedded**。
- **PlatformIO**：在 `platformio.ini` 里加 `lib_deps = cxlab/BoopFace@^0.2.3`。
- **压缩包**：从[发布页](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)下载，用「项目 → 导入库 → 添加 .ZIP 库」安装。

**一分钟试用**：打开「文件 → 示例 → BoopFace Embedded」。

- **SerialEyes** 不需要屏幕，直接在串口监视器里用字符画出眼睛。
- **OledSSD1306** 跑在 0.96 寸 128×64 的 I²C OLED 上（先装 Adafruit SSD1306 库）。

串口监视器设成 115200 波特率、「换行」结尾，输入表情名就能看效果，比如 `success`、`love`、`dizzy`。

**写进自己的程序**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160，每个像素 1 位
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // 把 pixels 交给你的屏幕驱动
  }
}

// 用你自己的事件带动表情：
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

眼睛会自己眨眼、东张西望。你的程序只需要说「发生了什么」，表情交给它。接了摄像头或距离传感器，用 `eyes.lookAt(x, y)` 让眼睛看过去，`eyes.lookAt(0, 0)` 让它重新自己张望。核心不依赖 Arduino：时间、画布和屏幕驱动由你的程序提供。

## 全部 41 种表情

| 类别 | 动作名 |
| --- | --- |
| 日常 | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| 反馈 | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| 等待 | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| 语音 | `listening` `speaking` |
| 个性 | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| 0.2.3 新增 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## 现在的状态

实验版。28 种开发板和屏幕的组合都在自动检查里编译通过，但还没有全部在实物上测过。如果你在自己的板子上跑过，哪怕只说一句「能用」，也欢迎提交[实机验证报告](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml)。

这个版本只画眼睛：表情、眨眼、东张西望、注视、等待和睡眠唤醒。网页版的头部、天线、拖动、挤压和鼠标跟随不包含在内。模拟器支持十种语言，导出的设置注释跟随所选语言。

## 支持的开发板和屏幕

表情核心是独立的 C++11 库，不依赖 ESP32、Arduino、浏览器或具体屏幕驱动，内部不分配堆内存。ESP32 和树莓派 Pico 是首批参考接入，其他控制器可编写自己的显示适配。

| 构建环境 | 开发板 | 屏幕 |
| --- | --- | --- |
| `esp32-s3-st7789` | ESP32-S3-DevKitC-1 | ST7789，240×240，SPI |
| `pico-st7789` | Raspberry Pi Pico / RP2040 | ST7789，240×240，SPI |
| `esp32-ssd1306` | ESP32 Dev Module | SSD1306，128×64，I²C，地址 `0x3C` |
| `esp32-ssd1306-128x32` | ESP32 Dev Module | SSD1306，128×32，I²C，地址 `0x3C` |
| `esp32-sh1106` | ESP32 Dev Module | SH1106，128×64，I²C，地址 `0x3C` |
| `esp32-s3-gc9a01` | ESP32-S3-DevKitC-1 | GC9A01 圆屏，240×240，SPI（接线同 `esp32-s3-st7789`） |
| `esp32-s3-st7789-240x280` | ESP32-S3-DevKitC-1 | ST7789 1.69″，240×280，SPI（接线同上） |
| `esp32-s3-st7789-240x320` | ESP32-S3-DevKitC-1 | ST7789 2.0″，240×320，SPI（接线同上） |
| `waveshare-s3-round-128` | 微雪 ESP32-S3-Touch-LCD-1.28 | 板载 GC9A01 圆屏，无需接线 |
| `cyd-ili9341` | ESP32-2432S028（CYD 黄板） | 板载 ILI9341，无需接线 |
| `t-display-st7789` | LilyGO T-Display | 板载 ST7789 1.14″，横屏 |
| `t-display-s3` | LilyGO T-Display-S3 | 板载 ST7789 1.9″，8 位并口，横屏 |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack 对应型号 | 板载屏幕，由 M5Unified 自动识别 |
| `esp32-s3-st7789-240x135` / `-320x240` | ESP32-S3-DevKitC-1 | ST7789 1.14″ / 2.0″ 横屏（接线同上） |
| `esp32-s3-st7735-128x160` / `-160x80` | ESP32-S3-DevKitC-1 | ST7735 1.8″ / 0.96″（接线同上） |
| `esp32-s3-ili9488` | ESP32-S3-DevKitC-1 | ILI9488 3.5″，480×320（接线同上） |
| `xiao-round-display` | Seeed XIAO ESP32S3 + 圆形扩展屏 | 插上即可，无需接线 |
| `esp32-s3-box-3` | 乐鑫 ESP32-S3-BOX-3 | 板载屏幕 |
| `waveshare-amoled-175` | 微雪 ESP32-S3-Touch-AMOLED-1.75 | 板载 AMOLED 圆屏 |
| `t-rgb-21` | LilyGO T-RGB 2.1″ | 板载 RGB 圆屏 |
| `guition-4848s040` | Guition ESP32-4848S040（86 面板） | 板载 RGB 方屏 |
| `nucleo-f411re-st7789` | ST 官方 NUCLEO-F411RE（STM32F411） | ST7789，240×240，SPI，接在 Arduino 排针上 |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE | SSD1306，128×64，I²C，地址 `0x3C` |

每个配置的屏幕驱动在 `examples/arduino/boards.h` 中各占一小段，主程序共用。引脚依据厂商资料；T-RGB、86 面板和 BOX-3 采用 Arduino_GFX 自带的板型配置，AMOLED 的引脚来自 ESPHome 设备库。实机上需要留意：ST7735 有多种版本（画面错位时可改用 `INITR_GREENTAB`）；AMOLED 可能需要微调列偏移；T-RGB 不同批次的初始化序列不同。眼睛是黑底白色，屏幕的红蓝顺序不影响显示。所有配置都在 CI 中编译通过，尚未实机验证；如果你在实物上运行过，欢迎提交"实机验证报告"Issue，模拟器里会标记为"社区已实机验证"。

**本版尚未进行实机测试。编译通过和电脑端测试，不代表已经确认屏幕接线、实际帧率或设备上的显示效果。** Web 与嵌入式版本共用表情名称和设计，但采用不同绘制器；嵌入式版每 20 毫秒采样原版几何参数并插值，保留原有眼部动作和时间过程；不绘制头部、天线及头部轮廓裁切，低分辨率边缘会有像素化差异。

## 不用硬件，先在电脑上看效果

用浏览器打开[在线模拟器](https://boopface.com/hardware/?lang=zh-CN)，不需要开发板、Python、Node.js 或编译工具。

它将**同一份嵌入式 C++ 源码编译成 WebAssembly**，不是原 Web Demo 或另一套 JavaScript 动画。支持 41 种动作（0.1 的 18 种，加上 0.2 跟随网页版 0.9 新增的鞠躬、观察、思考、眨眼、得意、眩晕、弹跳等 13 种，以及语音套件的聆听和说话，还有 0.2.3 新增的飞、喷嚏、律动等 8 种）、自动轮播、暂停/逐帧、注视方向，以及 32 种屏幕预设（圆屏、方屏、长条屏、开发套件和 OLED 五组）和宽高 16–512 的自定义分辨率。眼睛默认是圆角，`setRoundEyes(false)` 恢复直角。可设置完整显示或裁切铺满、缩放、偏移与圆形裁切。命名预设使用对应参考模组的 SVG 外框，保留 PCB、玻璃、安装孔与排线的不同结构；横屏、竖屏整板旋转，自定义分辨率使用通用外框。打开「注视跟随」后，鼠标可模拟接近的物体；感应范围、只看移动物体、跟随速度和离开后的停留时间在库接口里设置，真正的摄像头或传感器接入由宿主程序提供。暂停只冻结时间，仍可切换动作；慢速播放可用于检查过渡。浏览器输出不能代替真机接线、驱动、刷新率和性能测试。

## 在模拟器里调好，直接用到板子上

在模拟器里把眼睛调到满意，不用改代码，就能按同样的设置编译固件。这条路线需要**完整的项目文件夹**（里面有 `embedded/` 目录）：在 [GitHub 页面](https://github.com/CX-ArtLab/boopface) 点 *Code → Download ZIP*，或用 `git clone`。Arduino 库的 ZIP 里只有 `.ino` 示例，没有这些文件。

1. 打开模拟器，选你的屏幕。右边「固件」标签里的「型号与接线」有对应的开发板和接线表。
2. 调整布局、颜色、帧率、眨眼和过渡；屏幕是转着装的，就按「旋转 90°」。
3. 回到「固件」标签的 `eyes_settings.h` 页，点「下载文件」（或点「复制」，自己存成 `eyes_settings.h`）。
4. 把文件放进项目文件夹的 `embedded/examples/arduino/`，和 `main.cpp` 放在一起。
5. 安装 [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html)，在项目最上层（能看到 `embedded` 文件夹的那一层）打开终端，执行页面上的「编译命令」，例如 `pio run -d embedded -e esp32-s3-st7789 -t upload`。

**用 Arduino IDE**：用 ZIP 安装库（项目 → 导入库 → 添加 .ZIP 库），再打开「文件 → 示例 → BoopFace Embedded」里的 SerialEyes 或 OledSSD1306。这两个示例不读取 `eyes_settings.h`；想用模拟器里调好的设置，请按上面的步骤走。

| `eyes_settings.h` 里的设置 | 对应模拟器里的 |
| --- | --- |
| `EYES_MAX_FPS`、`EYES_AUTO_BLINK`、`EYES_IDLE_GAZE`、`EYES_TRANSITION_MS` | 帧率上限、眨眼、四处张望、打断过渡 |
| `EYES_FIT_COVER`、`EYES_ZOOM`、`EYES_OFFSET_X`、`EYES_OFFSET_Y` | 布局：完整显示或填满、大小、位置 |
| `EYES_INK_RGB`、`EYES_BACKGROUND_RGB` | 眼睛和底色，或选的配色（只用于彩色屏） |
| `EYES_TURN` | 屏幕旋转 90°；如果眼睛上下颠倒，把 `3` 改成 `1` |
| `EYES_FULL_PANEL` | 1.3 寸方形参考屏用整块屏，而不是中间 240×160 |

没有这个文件时固件用默认设置；这个文件不会被提交到 git。注视跟随需要板子接摄像头或距离传感器，所以不在导出内容里：库里的 `GazeTracker`（`lib/BoopFace/src/BoopFaceGaze.h`）接收传感器给出的目标位置。

## 接线

以下是 GPIO 编号，不是排针的物理序号。使用逻辑电平、电源均兼容 3.3 V、且引出 CS/DC/RST 的屏幕模块；带屏开发板需要按其原理图修改配置。

| ST7789 引脚 | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13（PA5） |
| MOSI / SDA | GPIO11 | GP19 | D11（PA7） |
| CS | GPIO10 | GP17 | D10（PB6） |
| DC | GPIO9 | GP20 | D9（PC7） |
| RST / RES | GPIO8 | GP21 | D8（PA9） |
| VCC | 3.3 V | 3.3 V | 3V3 |
| GND | GND | GND | GND |

不连接 MISO。背光按屏幕模块说明接线，例程不控制背光引脚。

ESP32 OLED 例程使用：SDA → GPIO21，SCL → GPIO22，VCC → 兼容模块的 3.3 V，GND → GND；若模块地址不同，需要修改 `0x3C`。

STM32 Black Pill 的 OLED：SDA → PB7，SCL → PB6。用 USB 线以 DFU 方式上传（按住 BOOT0 再按一下 NRST），串口命令也走同一根 USB 线。NUCLEO 通过板上 ST-LINK 的 USB 口上传和收发串口。

## 编译与使用

安装 PlatformIO，在项目根目录执行对应命令：

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

想用模拟器里调好的效果编译，见[在模拟器里调好，直接用到板子上](#在模拟器里调好直接用到板子上)。

所有板子共用同一个表情库，区别只在屏幕驱动那一小段。想让自己的项目清爽一些，可以只保留你那块板子在 `platformio.ini` 里的 `[env:...]` 配置和在 `examples/arduino/boards.h` 里的那一段，其他的都可以删掉。

只上传与你的开发板和接线匹配的环境。例如：

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

串口中发送英文动作名，末尾加换行：

- `love`：爱心。
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`：持续等待（旋转、环绕、波动、绽放、十字、方圆），直到新动作替换。
- `listening` / `speaking`：语音套件的聆听和说话，持续到新动作替换；程序里可用 `setVoiceLevel()` 传入音量。
- `success` / `failure`：任务成功或失败。
- `wary` / `inspect` / `angry` / `refuse`：警惕、审视、生气、拒绝。
- `sleep` / `wake`：睡眠、唤醒。
- `gaze -0.5 0.2`：由程序明确指定注视方向，坐标范围 `[-1,1]`。注视幅度由 `EyesConfig::gazeRange`（或运行时 `setGazeRange()`）决定：`Small` 为原来的 8 × 6，`Medium`（默认）为 20 × 18，眼睛最远到表情区域边缘；`Large` 为 30 × 21，会稍微越过边缘。眼睛靠近边缘时按 Web 版公式变窄并向内收，看起来像在转向侧面；眼睛居中时三档画面完全相同。
- `look off` / `look on`：闲着时眼睛会隔一会儿自己看看四周（默认打开，对应 `EyesConfig::idleGaze` 或运行时 `setIdleGaze()`）；`look off` 让它一直看正前方。`gaze` 指定了非正中的方向后，由程序接管并保持；`gaze 0 0` 交还给它自己东张西望。
- `demo`：轮流播放全部动作；有效的手动动作会退出轮播。
- `reset`：回到待机。
- `help`：列出命令。

完整动作还包括 `idle`、`bored`、`input`、`affirm`（肯定）、`surprise`、`random`，以及 0.2 新增的 `observe`、`think`、`ponder`、`bow`、`shake`、`wink`、`smug`、`bounce`、`smug-bounce`、`dizzy`。0.5 版的旧名字（`send`、`warning`、`blocked`、`error` 等）在 1.0 之前仍可使用，对照关系详见英文接口说明。

0.2.3 新增：`fly-left`、`fly-right`、`fly-up`、`fly-down`、`sneeze`、`puppy-eyes`、`doze`、`beat`，和网页版 0.10 的新表情一样。

## 接入自己的设备

库在 `embedded/lib/BoopFace`。Arduino 用户可将这个目录复制到自己的 `libraries` 目录；也可以从[嵌入式发布页](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)下载 `BoopFace-Embedded-0.2.3.zip`，用“项目 → 导入库 → 添加 .ZIP 库”安装。也可以直接在 Arduino 库管理器里搜索 **BoopFace Embedded** 安装。其他 C++11 平台可编译库的整个 `src` 目录。

[PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) 已收录 `cxlab/BoopFace`，在 `platformio.ini` 的环境配置中添加：

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

库里带两个 Arduino IDE 示例，在“文件 → 示例 → BoopFace Embedded”下：**SerialEyes** 在串口监视器里用字符画出眼睛，不需要屏幕；**OledSSD1306** 运行在 0.96 寸 128×64 I²C OLED 上（需先安装 Adafruit SSD1306 库）。两个示例都可以在串口监视器里输入动作名来播放。CI 会为 ESP32 和 RP2040 编译它们。

绘制核心不要求安装 Adafruit 库，例程中的显示驱动才需要它们。

你的程序负责提供持续递增的毫秒时间、调用 `eyes.update(nowMs)`，并将新生成的位图交给屏幕驱动。时间支持 32 位计数器回绕；不要混用多个时钟，也不要让多个任务同时无保护地操作同一实例。

240×160 眼睛画布需要 4,800 字节，TFT 例程另需 480 字节颜色转换行缓冲；128×64 画布需要 1,024 字节，OLED 驱动还会拥有自己的显示缓冲。上述数字不包含系统、驱动和其他实例内存；原版动作的只读几何表另占约 80 KB 闪存，不分配堆内存。例程限制最高 25 FPS，实际帧率需要实测。

输出是按行、每字节高位优先的 1 位位图，每行向上补齐到整字节。它不是 SSD1306 原生分页格式；例程通过驱动的 `drawBitmap()` 转换。颜色由宿主程序映射，因此可以用于黑白 OLED，也可以在彩屏上设置不同眼睛颜色。

运行中可以调用 `setTiming(maxFps, autoBlink, transitionMs)` 修改帧率、自动眨眼和过渡时间，当前动作不会重新开始，取值范围与 `begin()` 相同。`stopWaiting(nowMs)` 只结束等待，不影响其他动作；新动作会直接替换上一个动作。完整接口见[英文说明](README.md#actions-and-lifecycle)。

在电脑上检查核心：`bash embedded/tools/test-native.sh`（GCC/Clang 地址与未定义行为检查）。CI 另外编译全部 28 个参考配置；这只是编译，不代表实机测试。

**同一个产品、不同平台适配：表情属于项目本身，ESP32 只是其中一个入口。**

