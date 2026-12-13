# BoopFace Embedded

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[Main project](../README.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: the same eye expressions on ESP32, STM32 and Raspberry Pi Pico board screens">
</p>

**Expressive robot eyes for small screens.** 41 expressions with smooth transitions; while idle they blink and look around on their own. ESP32, ESP32-S3, ESP32-C3, STM32 and Raspberry Pi Pico (RP2040), on round, square and bar TFTs, AMOLED and monochrome OLED. MIT licensed, free for commercial use too.

**See it before you wire anything: [online simulator](https://boopface.com/hardware/?lang=en).** It runs this exact C++ engine in your browser on 58 screens, no board needed.

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="BoopFace Embedded Studio: eyes on a board screen, expression buttons and the screen list" width="100%">

## Quick start

**Install** (pick one)

- **Arduino IDE**: open the Library Manager and search for **BoopFace Embedded**.
- **PlatformIO**: add `lib_deps = cxlab/BoopFace@^0.2.3` to `platformio.ini`.
- **ZIP**: download it from the [release page](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) and use *Sketch → Include Library → Add .ZIP Library*.

**Try it in a minute**: open *File → Examples → BoopFace Embedded*.

- **SerialEyes** needs no screen. It draws the eyes as text in the Serial Monitor.
- **OledSSD1306** runs on a 0.96″ 128×64 I²C OLED (install the Adafruit SSD1306 library first).

Set the Serial Monitor to 115200 baud with "Newline" endings and type an expression name, such as `success`, `love` or `dizzy`.

**Put it in your own program**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 x 160, 1 bit per pixel
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // send pixels to your screen driver
  }
}

// Let your own events drive the face:
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

The eyes blink and look around on their own. Your program only says what happened; the face does the rest. With a camera or a distance sensor, `eyes.lookAt(x, y)` turns the eyes toward it and `eyes.lookAt(0, 0)` lets them look around again. The core has no Arduino dependency: your program supplies the clock, the pixel buffer and the display driver.

## All 41 expressions

| Kind | Names |
| --- | --- |
| Everyday | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| Feedback | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| Waiting | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| Voice | `listening` `speaking` |
| Personality | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| New in 0.2.3 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## Status

Experimental. All 62 board and screen configurations build in CI, but not every one has been checked on real hardware. If you run it on your board, a [hardware report](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml) helps a lot, even a one-line "works".

An **experimental**, portable C++11 implementation of the BoopFace eye expressions. It renders eyes only, with no head, antenna, dragging, squeezing, pointer listeners, network client or AI model. The embedded package is independent of the SVG component and its Demo UI.

The expression engine is independent of ESP32, Arduino and the display driver. ESP32 and Raspberry Pi Pico are reference integrations, not a promise of compatibility with every board or display. **Compilation and host tests do not certify physical hardware performance, wiring or visual fidelity.** No physical-board testing has been performed for this preview.

## Architecture and scope

- `lib/BoopFace/`: standalone MIT C++11 library; no third-party runtime dependencies or heap allocations in the core.
- `examples/arduino/`: display transport and serial command example using Adafruit drivers.
- `platformio.ini`: pinned reference build configurations.
- `tests/`: native engine tests, including framebuffer guards and 32-bit clock rollover.
- `tools/render-frame.cpp`: host-only PBM frame renderer for inspecting the actual engine output.

The Web and embedded implementations share expression names and visual design. They have **separate renderers**. The embedded engine interpolates geometry sampled from the original Web actions at 20 ms intervals, preserving their eye motion and timing on a small 1-bit raster surface. Anti-aliasing, head rendering and head-dependent silhouette clipping are excluded.

## Animation preview (no hardware)

Open the [online simulator](https://boopface.com/hardware/?lang=en) in a current browser. No board, compiler, Python or Node.js is needed.

The preview runs **this exact embedded C++ engine compiled to WebAssembly**, not the separate Web avatar renderer. It offers 41 actions (the 18 of 0.1, plus 13 that 0.2 brings over from the Web avatar 0.9, such as bow, observe, think, wink, smug, dizzy and bounce, and the Voice Kit's listening and speaking, and the 8 of 0.2.3 such as fly, sneeze and beat), cycling/manual interruption, pause/step, playback speed, explicit gaze, blink/transition switches, and 58 screen presets in five groups (round, square, bar, dev kits and OLEDs) plus custom resolutions from 16 to 512 pixels per axis. Eyes are rounded by default; `setRoundEyes(false)` keeps the straight cuts. Layout controls include aspect-preserving fit, crop-to-fill, zoom, offsets and circular clipping. Named presets use SVG front views of specific reference modules. TFT mode centers a 240×160 mask inside a 240×240 canvas, matching the Arduino example. OLED mode renders a 128×64 mask; it does not emulate the display driver's page conversion. Changing the screen restarts the simulation; timing, layout and display changes apply without restarting, and hidden tabs freeze its clock. This validates animation, not board performance or screen electronics.

The [online simulator](https://boopface.com/hardware/?lang=en) supports 10 languages; exported settings comments follow the selected language.

## From the preview to your board

Tune the eyes in the simulator, then build the firmware with exactly those settings, without editing code. This route needs the **full project folder** (the one that contains `embedded/`): on the [GitHub page](https://github.com/CX-ArtLab/boopface) choose *Code → Download ZIP*, or use `git clone`. The Arduino library ZIP holds only the `.ino` examples, not these files.

1. Open the simulator and pick your screen. In the **Firmware** tab, *Board and wiring* lets you pick the board and shows its wiring table. For a screen that isn’t listed, choose *Custom* and fill in the driver and pins there.
2. Adjust layout, colours, frame rate, blinking and transitions, and turn the module if it is mounted turned.
3. Back in the **Firmware** tab, on the `eyes_settings.h` page, press **Download settings file** (or **Copy** and save the text as `eyes_settings.h`).
4. Put the file in the project folder's `embedded/examples/arduino/`, next to `main.cpp`.
5. Install [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html), open a terminal in the top folder of the project (the one that contains `embedded`) and run the build command shown on the page, for example `pio run -d embedded -e esp32-s3-st7789 -t upload`.

**Arduino IDE**: install the library from the ZIP (*Sketch → Include Library → Add .ZIP Library*), then open *File → Examples → BoopFace Embedded* (SerialEyes, OledSSD1306). These two examples do not read `eyes_settings.h`; to use settings from the simulator, follow the steps above.

| Setting in `eyes_settings.h` | Preview control |
| --- | --- |
| `EYES_MAX_FPS`, `EYES_AUTO_BLINK`, `EYES_IDLE_GAZE`, `EYES_TRANSITION_MS` | Frame-rate cap, blinking, looking around, transitions |
| `EYES_FIT_COVER`, `EYES_ZOOM`, `EYES_OFFSET_X`, `EYES_OFFSET_Y` | Layout: fit or fill, size, position |
| `EYES_INK_RGB`, `EYES_BACKGROUND_RGB` | Eye and background colours, or a palette (colour panels only) |
| `EYES_TURN` | Screen rotation 90°; if the eyes appear upside down, change `3` to `1` |
| `EYES_FULL_PANEL` | On the 240×240 reference module, use the whole panel instead of the 240×160 strip |
| `EYES_PIN_SCK`, `EYES_PIN_SDA` and the other `EYES_PIN_*` | The pins of the board you picked (such as the xiaozhi breadboard) or of your custom hardware |
| `EYES_CUSTOM_DRIVER`, `EYES_PANEL_W`, `EYES_PANEL_H`, `EYES_ROTATION` | Custom hardware: driver, panel size and direction |

Without the file the firmware uses its defaults, and git ignores it. Gaze following needs a camera or distance sensor on the board, so it is not part of the export: the library's `GazeTracker` (`lib/BoopFace/src/BoopFaceGaze.h`) takes the target position your sensor reports.

## Reference configurations

Each row below is a build environment in `platformio.ini`: 62 in all, and every one compiles in CI. The **Status** column tells *compiles* apart from *tested on hardware*: today every row only compiles, none has been checked on a real board yet; rows change to “Tested on hardware ✓” as hardware reports come in.

**Separate screen modules, wired yourself** (ESP32-S3-DevKitC-1, see [Wiring](#wiring))

| Build environment | Screen | Status |
| --- | --- | --- |
| `esp32-s3-st7789` | ST7789 1.3″ / 1.54″, 240×240 | Compiles |
| `esp32-s3-st7789-240x280` / `-240x320` | ST7789V2 1.69″ 240×280 / ST7789 2.0″ 240×320 | Compiles |
| `esp32-s3-st7789-240x135` / `-320x240` | ST7789 1.14″ / 2.0″, landscape | Compiles |
| `esp32-s3-st7735-128x160` / `-160x80` | ST7735 1.8″ / 0.96″ | Compiles |
| `esp32-s3-gc9a01` | GC9A01 1.28″ round, 240×240 | Compiles |
| `esp32-s3-ili9341` | ILI9341 2.4″ / 2.8″, 320×240 landscape | Compiles |
| `esp32-s3-st7796` | ST7796S 3.5″ / 4.0″, 480×320 landscape | Compiles |
| `esp32-s3-ili9488` | ILI9488 3.5″, 480×320 | Compiles |
| `esp32-ssd1306` / `-128x32` | SSD1306 0.96″ 128×64 / 0.91″ 128×32, I²C, ESP32 Dev Module | Compiles |
| `esp32-sh1106` | SH1106 1.3″ 128×64, I²C, ESP32 Dev Module | Compiles |
| `esp32-c3-ssd1306` | SSD1306 0.96″, ESP32-C3 SuperMini (SDA GPIO8, SCL GPIO9) | Compiles |
| `xiao-s3-ssd1306` | Seeed XIAO ESP32S3 + 0.96″ OLED on the Seeed Studio Expansion Board | Compiles |

**xiaozhi AI and Chinese AI dev boards**

| Build environment | Board | Status |
| --- | --- | --- |
| `lckfb-szp-s3` | LCKFB SZPI ESP32-S3 (立创·实战派, ST7789 2.0″ 320×240) | Compiles |
| `lckfb-szp-c3` | LCKFB SZPI ESP32-C3 (same 2.0″ screen) | Compiles |
| `atk-dnesp32s3` | ALIENTEK DNESP32S3 (正点原子) with its 2.4″ SPI LCD (ATK-MD0240) | Compiles |
| `xiaozhi-bread-oled` / `-128x32` | xiaozhi AI breadboard (ESP32-S3 + SSD1306, SDA GPIO41, SCL GPIO42) | Compiles |
| `xingzhi-cube-154` | Xingzhi Cube 1.54″ (星智) | Compiles |
| module builds | xiaozhi AI breadboard with an ST7789 / GC9A01 / ILI9341 colour screen: the module's own build, with the pins in the settings file the simulator exports | Compiles |

**Boards and kits with a built-in screen** (no wiring)

| Build environment | Board | Status |
| --- | --- | --- |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 (GC9A01 round) | Compiles |
| `waveshare-s3-lcd-185` | Waveshare ESP32-S3-Touch-LCD-1.85 (ST77916 360×360 round) | Compiles |
| `waveshare-s3-lcd-169` | Waveshare ESP32-S3-Touch-LCD-1.69 (ST7789V2 240×280) | Compiles |
| `waveshare-s3-lcd-2` | Waveshare ESP32-S3-Touch-LCD-2 (ST7789T3, 320×240 landscape) | Compiles |
| `waveshare-s3-lcd-147` | Waveshare ESP32-S3-LCD-1.47 (ST7789 172×320, landscape) | Compiles |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 (CO5300 round) | Compiles |
| `jc3636w518` | Guition JC3636W518 (ST77916 1.8″ 360×360 round) | Compiles |
| `jc3248w535` | Guition JC3248W535 (AXS15231B 3.5″ 320×480) | Compiles |
| `guition-4848s040` | Guition ESP32-4848S040 (86 box, ST7701S 480×480) | Compiles |
| `cyd-ili9341` | ESP32-2432S028 (CYD, ILI9341 2.8″) | Compiles |
| `sunton-3248s035` | ESP32-3248S035 (ST7796 3.5″) | Compiles |
| `t-display-st7789` / `t-display-s3` | LilyGO T-Display / T-Display-S3 | Compiles |
| `t-display-s3-long` | LilyGO T-Display-S3-Long (AXS15231B 180×640) * | Compiles |
| `t-display-s3-amoled` | LilyGO T-Display-S3 AMOLED (RM67162 240×536) * | Compiles |
| `t-qt-pro` | LilyGO T-QT Pro (GC9107 0.85″) | Compiles |
| `t-rgb-21` | LilyGO T-RGB 2.1″ (ST7701S 480×480 round) | Compiles |
| `xiao-round-display` | Seeed XIAO ESP32S3 + Round Display for XIAO | Compiles |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | Compiles |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack Dial / AtomS3 / CoreS3 / StickC Plus2 | Compiles |
| `m5-core2` / `m5-basic` / `m5-cardputer` | M5Stack Core2 / Core Basic, Gray, Fire / Cardputer | Compiles |

\* These two screens are wider than the 512 pixels the eyes go up to, so the eyes are drawn at half size and every pixel is shown 2 × 2; the simulator shows the same.

**Desk robots**

| Build environment | Board | Status |
| --- | --- | --- |
| `esp-sparkbot` | Espressif ESP-SparkBot (ST7789 240×240) | Compiles |
| `otto-robot` / `otto-robot-camera` | Otto (xiaozhi), standard / camera version | Compiles |
| `electron-bot` | ElectronBot (xiaozhi, GC9A01 round) | Compiles |

**Raspberry Pi Pico / RP2040 and STM32**

| Build environment | Board | Status |
| --- | --- | --- |
| `pico-st7789` | Raspberry Pi Pico + ST7789 240×240 | Compiles |
| `pico-lcd-13` / `pico-lcd-114` | Pico + Waveshare Pico-LCD-1.3 / Pico-LCD-1.14 (plugs onto the Pico) | Compiles |
| `pico-ssd1306` | Pico + SSD1306 0.96″ (SDA GP4, SCL GP5) | Compiles |
| `rp2040-lcd-128` | Waveshare RP2040-LCD-1.28 (GC9A01 round) | Compiles |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE + ST7789 240×240, on the Arduino header | Compiles |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE + SSD1306 | Compiles |

**Custom hardware**: `custom-esp32s3`, `custom-esp32`, `custom-esp32c3`. For a screen that isn’t listed, if its driver chip is ST7789, ST7735, GC9A01, ILI9341, ST7796 or ILI9488 (SPI), or SSD1306 or SH1106 (I²C), pick the chip, driver and pins under *Firmware → Board and wiring* in the simulator, export the settings file and build with one of these three. Each driver path compiles in CI; whether your pins and settings are right only shows on the real hardware.

`examples/arduino/boards.h` holds one small display adapter per configuration; the main program is shared. Pins follow the vendors’ documentation and example code: the Waveshare, LCKFB and LilyGO examples, the device configurations bundled with Arduino_GFX 1.4.9 (T-RGB, the 86 box, BOX-3, JC3636W518, JC3248W535, T-Display-S3-Long and AMOLED, T-QT Pro, ESP32-3248S035), the ESPHome device page (AMOLED 1.75), and the board files of the open-source xiaozhi-esp32 firmware (LCKFB SZPI, ALIENTEK, the xiaozhi breadboard, Xingzhi Cube, Otto, ElectronBot, ESP-SparkBot). The Waveshare 1.85″ round board ships with two panel versions; like Waveshare’s own example, the firmware reads the panel ID and picks the matching start-up sequence. M5Unified identifies the actual M5Stack board at runtime. Round panels enable the core’s circular layout. Known things to check on real hardware: ST7735 boards come in several variants (try `INITR_GREENTAB` if the picture is offset or garbled); the CO5300 may need a small column offset; T-RGB revisions differ in their ST7701 init sequence. The eyes are white on black, so a swapped red/blue order does not show. If you run one of these on real hardware, please open a *Hardware report* issue so the preview can mark it as community-verified.

The TFT example reserves a centered 240×160 eye viewport. Its mask is 4,800 bytes plus a 480-byte RGB565 conversion row. The OLED mask is 1,024 bytes; its driver also owns a display buffer. These numbers exclude the engine, driver and framework overhead. No PSRAM is required by the core. Actual frame rate depends on the CPU, screen and bus; the example's 25 FPS setting is a ceiling, not a measured throughput claim.

### Wiring

Use the **GPIO names**, not the physical header pin numbers. This example assumes a 3.3 V-compatible screen module with exposed CS, DC and reset. Built-in screens and other module revisions need their own pin configuration and initialization.

| ST7789 connection | ESP32-S3 GPIO | Pico GPIO | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | 12 | GP18 | D13 (PA5) |
| MOSI / SDA | 11 | GP19 | D11 (PA7) |
| CS | 10 | GP17 | D10 (PB6) |
| DC | 9 | GP20 | D9 (PC7) |
| RST / RES | 8 | GP21 | D8 (PA9) |
| GND | GND | GND | GND |
| VCC | 3.3 V | 3.3 V | 3V3 |

MISO is unused. Backlight wiring depends on the screen module; follow its specification. The example does not drive a backlight pin. For the ESP32 OLED reference, connect SDA to GPIO21, SCL to GPIO22, GND to GND and the compatible module's VCC to 3.3 V. Change `0x3C` if the OLED uses another address. On the Black Pill, connect the OLED's SDA to PB7 and SCL to PB6; upload over USB in DFU mode (hold BOOT0 and tap NRST), and the serial commands arrive over the same USB cable. The NUCLEO uploads and talks serial through its ST-LINK USB port.

The xiaozhi AI breadboard build (bread-compact-wifi-lcd in xiaozhi-esp32) wires a colour screen as SCK → GPIO21, MOSI → GPIO47, CS → GPIO41, DC → GPIO40, RST → GPIO45, backlight → GPIO42. Pick your screen in the simulator, choose *xiaozhi breadboard* as the board, and the settings file you download carries these pins; the build command is the same as for the plain module.

### Build and run

Install [PlatformIO Core](https://docs.platformio.org/en/latest/core/installation/index.html), then from the repository root:

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

To build with settings tuned in the preview, see [From the preview to your board](#from-the-preview-to-your-board).

Every board shares the same eyes library; only its screen code differs. If you want a tidy copy for your project, keep your board's `[env:...]` section in `platformio.ini` and its block in `examples/arduino/boards.h`, and delete the others.

Upload **only the environment matching your board and wiring**:

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

Pico USB upload/serial behavior and ESP32 USB versus UART port selection depend on the board, boot mode and host. Specify your upload or monitor port when needed. The firmware initializes into idle without waiting for a serial connection. Send newline-terminated commands at 115200 baud:

```text
help
love
waiting
success
sleep
wake
gaze -0.5 0.2
look off
demo
reset
```

`demo` cycles the expressions. A valid manual action stops the cycle. `reset` returns to idle. Commands are bounded to 47 bytes; an overlong line is discarded rather than interpreted partially. Gaze coordinates are normalized to `[-1,1]` and are explicit host input, not mouse following. A `gaze` away from the centre takes over and holds; `gaze 0 0` hands the eyes back to looking around by themselves. `look off` keeps idle eyes looking ahead, `look on` turns looking around back on.

## Embed the engine in another product

Install [BoopFace from PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) by adding this dependency to your environment in `platformio.ini`:

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

For Arduino IDE, download `BoopFace-Embedded-0.2.3.zip` from the [embedded release](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) and import it with *Sketch → Include Library → Add .ZIP Library*, or copy `lib/BoopFace` into an Arduino `libraries` folder. It is also in the Arduino Library Manager: search for **BoopFace Embedded**. For non-Arduino projects, compile the source directory into your C++11 application; no Arduino library is needed.

The library ships two Arduino IDE examples under *File → Examples → BoopFace Embedded*: **SerialEyes** draws the eyes as text in the Serial Monitor and needs no screen, and **OledSSD1306** runs them on a 0.96″ 128×64 I²C OLED (install *Adafruit SSD1306* first). Both take action names typed in the Serial Monitor. CI compiles them for ESP32 and RP2040.

```cpp
#include <BoopFace.h>
boopface::Eyes eyes;
uint8_t pixels[4800]; // 240 x 160, 1 bit per pixel

bool initEyes(uint32_t nowMs) {
  boopface::EyesConfig config;
  if (!eyes.begin(config, pixels, sizeof pixels, nowMs)) return false;
  eyes.startWaiting(nowMs);
  return true;
}

void tick(uint32_t nowMs) {
  if (eyes.update(nowMs)) {
    // Send eyes.data() to your display adapter.
  }
}

void taskFinished(uint32_t nowMs, bool ok) {
  eyes.play(ok ? "success" : "failure", nowMs);
}
```

The application provides an advancing `uint32_t` millisecond clock. A clock rollover is supported; do not change clock domains or send backwards timestamps. Call the engine from one task or serialize access yourself. Every frame is a complete opaque 1-bit mask: rows are MSB-first, each row occupies `(width + 7) / 8` bytes, and padding bits stay zero. Map 1 to an eye color and 0 to the background. Drivers with another packing scheme must convert it; do not copy it directly into SSD1306 native page memory. The example uses the driver's `drawBitmap()` conversion.

`begin()` validates dimensions (16–512 per axis), caller-owned buffer capacity, FPS (1–60), and transition duration (0–2000 ms). The buffer must outlive the engine and must not overlap its object. A failed `begin()` leaves an existing valid configuration intact. There is no buffer allocation or screen-driver initialization inside the engine.

## Actions and lifecycle

`idle`, `bored`, `waiting-spin`, `waiting-wrap`, `input`, `affirm`, `success`, `failure`, `wary`, `inspect`, `angry`, `refuse`, `surprise`, `love`, `random`, `sleep`, `wake`, `waiting-wave`, and since 0.2 `observe`, `ponder`, `think`, `waiting-bloom`, `waiting-cross`, `shape-wait`, `bow`, `shake`, `smug`, `wink`, `dizzy`, `bounce`, `smug-bounce`, `listening`, `speaking`, and since 0.2.3 `fly-left`, `fly-right`, `fly-up`, `fly-down`, `sneeze`, `puppy-eyes`, `doze`, `beat` (appended in this order, so the earlier numeric IDs stay).

`waiting-wave` is an additional persistent waiting variant restored from the first experimental C++ implementation: two elliptical eyes bob with a 1400 ms period and staggered phase. The original waiting variants remain available. The SVG waiting-wave variant is separately tuned to three 1100 ms cycles; this hardware variant retains its earlier continuous 1400 ms motion. Its numeric ID is appended after `wake` to retain existing command IDs.

The names match the Web avatar and describe what the eyes do. `waiting` also starts `waiting-spin`. Names from 0.5 still parse until 1.0: `wait` → `waiting-spin`; `send` → `affirm`; `warning` → `wary`; `blocked` / `policy-blocked` → `angry`; `error` / `system-error` / `connection-error` → `refuse`; `failed` / `fail` → `failure`; `verify` / `review` → `inspect`; `slot` → `random`. `Action::Affirm`, `Wary`, `Angry`, `Refuse` and `WaitingSpin` keep the numeric IDs of the old enumerators.

- `play(name, nowMs)` returns false for an invalid command and leaves the active action unchanged.
- One-shot expressions return to idle. Idle, waiting, input, listening, speaking and sleep persist until another command.
- A new action replaces the previous action; there are no deferred callbacks that can finish an older action later.
- Repeating the current waiting, input, listening, speaking or sleep action does not restart it.
- `stopWaiting(nowMs)` only stops waiting; it leaves other actions alone.
- `setVoiceLevel(level, nowMs)` or `setVoiceLevel(low, high, nowMs)` feeds the loudness while `listening` or `speaking` plays (0 to 1; while speaking the left eye takes low sounds, the right eye high ones). Without a value from the last 260 ms, listening holds still and speaking keeps a speech rhythm of its own, as on the Web.
- Settled sleep stops drawing. `wake(nowMs)` only acts when sleeping.
- `lookAt(x,y)` clamps finite coordinates, normalizes non-finite input to zero, and does not wake sleeping eyes. A new gaze shows on the next frame within `maxFps`, so a sensor can call it on every loop; `redraw()` makes the next `update()` draw at once. Gaze applies only to idle, preserving the original eye motion of active expressions.
- Idle look-around (0.2.2): while idle, the eyes pick a new spot every 1.15 to 3.05 s, up to about half the gaze reach, and ease there, like the Web avatar. It is on by default; `EyesConfig::idleGaze = false` or `setIdleGaze(false)` keeps idle eyes looking ahead. Any `lookAt()` direction other than the centre takes over and holds; `lookAt(0, 0)` hands the eyes back. Expressions ease back from where the eyes were looking and return to a centred face. The random sequence is seeded from the `begin()` time, so the same timeline gives the same frames.
- `setTiming(maxFps, autoBlink, transitionMs)` changes frame rate, blinking and transition time without restarting the current action; it accepts the same ranges as `begin()`.
- `EyesConfig::gazeRange` (or `setGazeRange()` at runtime) sets how far `lookAt(±1, ±1)` moves the eyes in the 160 × 100 face area: `Small` 8 × 6 (the original reach), `Medium` 20 × 18 (default; reaches the edge of the face area) and `Large` 30 × 21 (slightly past it). Near the edge the eyes narrow and shift inward with the Web avatar's formula, so a sideways look reads as turning. A centred gaze draws exactly the same pose at every range.
- Dragging, head deformation, antenna controls and Web DOM events are not part of this API.

## Checks

```sh
bash embedded/tools/test-native.sh
```

The host test uses GCC/Clang address and undefined-behavior sanitizers. CI separately compiles all 62 reference configurations (the `firmware` matrix in `.github/workflows/embedded.yml`); that is a compile check, not a hardware test. Hardware-specific acceptance still requires checking boot, screen orientation, reset/backlight behavior, every expression, actual FPS and coexistence with the host application's other work.

For a host-rendered frame:

```sh
g++ -std=c++11 -I embedded/lib/BoopFace/src \
  embedded/lib/BoopFace/src/BoopFace.cpp \
  embedded/tools/render-frame.cpp -o /tmp/render-eyes
/tmp/render-eyes love 900 > /tmp/love.pbm
```

### Technical references

- [ESP32-S3-DevKitC-1](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/index.html)
- [PlatformIO ESP32-S3 target](https://docs.platformio.org/en/latest/boards/espressif32/esp32-s3-devkitc-1.html)
- [PlatformIO Pico target](https://docs.platformio.org/en/latest/boards/raspberrypi/pico.html)
- [Adafruit GFX canvas and bitmap formats](https://learn.adafruit.com/adafruit-gfx-graphics-library/minimizing-redraw-flicker)

The library is an original adaptation of this project's own expressions. Third-party display drivers remain under their own licenses; they are not copied into this library. Project support: [Ko-fi](https://ko-fi.com/P0E625WIOI).
