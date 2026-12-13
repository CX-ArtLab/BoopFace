# BoopFace Embedded

<p align="center">
  <b>Project home: <a href="https://github.com/CX-ArtLab/boopface">github.com/CX-ArtLab/boopface</a></b><br>
  This repository is only the Arduino Library Manager copy. Guide, issues and stars live in the main project.
</p>

<p align="center">
  <a href="https://github.com/CX-ArtLab/boopface"><img src="https://img.shields.io/github/stars/CX-ArtLab/boopface?style=for-the-badge&logo=github&label=Star%20the%20main%20project" alt="Star the main project on GitHub"></a>
  <a href="https://boopface.com/hardware/"><img src="https://img.shields.io/badge/Try%20it-online%20simulator-111111?style=for-the-badge" alt="Try the online simulator"></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/CX-ArtLab/boopface/main/assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: the same eye expressions on ESP32, STM32 and Raspberry Pi Pico board screens">
</p>

**Expressive robot eyes for small screens.** 41 expressions with smooth transitions, on ESP32, ESP32-S3, ESP32-C3, STM32 and Raspberry Pi Pico (RP2040). Round and square TFT, bar screens, AMOLED and monochrome OLED. MIT licensed.

**See it before you wire anything: [online simulator](https://boopface.com/hardware/).** It runs this exact engine in your browser on 58 screens, no board needed.

<img src="https://raw.githubusercontent.com/CX-ArtLab/boopface/main/assets/readme/boopface-embedded-simulator.jpg" alt="BoopFace Embedded Studio: eyes on a board screen, expression buttons and the screen list" width="100%">

## Install

- **Arduino IDE**: open the Library Manager and search for **BoopFace Embedded**.
- **PlatformIO**: add `cxlab/BoopFace@^{{VERSION}}` to `lib_deps` in `platformio.ini`.
- **ZIP**: download it from the [release page](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v{{VERSION}}) and use *Sketch → Include Library → Add .ZIP Library*.

## Try it in a minute

Open *File → Examples → BoopFace Embedded*:

- **SerialEyes** needs no screen. It draws the eyes as text in the Serial Monitor.
- **OledSSD1306** runs on a 0.96″ 128×64 I²C OLED (install *Adafruit SSD1306* first).

In both, open the Serial Monitor at 115200 baud ("Newline" endings) and type an expression name, such as `success`, `love` or `dizzy`. On the OLED example, `demo` cycles through them.

## Use it in your sketch

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 x 160, 1-bit pixels
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // send pixels to your screen
  }
}

// Let your own events drive the face:
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

The eyes blink and look around on their own. `eyes.lookAt(x, y)` turns them toward anything your sensors find, and `eyes.lookAt(0, 0)` lets them look around again. Your code only says what happened; the face does the rest. The core has no Arduino dependency: you supply the clock, the pixel buffer and the display driver.

## Expressions

| Kind | Names |
|---|---|
| Everyday | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| Feedback | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| Waiting | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| Voice | `listening` `speaking` |
| Personality | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| New in 0.2.3 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## Status

Experimental. All 62 board and screen configurations build in CI, but not every one has been checked on real hardware. If you run it on your board, a [hardware report](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml) helps a lot, even a one-line "works".

Full guide, wiring and the firmware project for simulator settings: [Embedded docs](https://github.com/CX-ArtLab/boopface/tree/main/embedded).

Version {{VERSION}}. License: MIT (see LICENSE).
