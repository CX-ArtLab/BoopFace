# BoopFace Embedded 임베디드 버전

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English · 전체 API 설명](README.md) · [메인 프로젝트로 돌아가기](../docs/README.ko.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: 같은 눈 표정이 ESP32, STM32, 라즈베리 파이 Pico의 여러 화면에서 움직입니다">
</p>

**작은 화면을 위한, 표정이 풍부한 로봇 눈.** 41가지 표정이 부드럽게 바뀌고, 쉬는 동안에는 스스로 깜빡이고 두리번거립니다. ESP32, ESP32-S3, ESP32-C3, STM32, 라즈베리 파이 Pico(RP2040)를 지원하고 원형·사각·가로형 화면, AMOLED, 흑백 OLED에서 쓸 수 있습니다. MIT 오픈소스라 상업용으로도 무료입니다.

**배선하기 전에 먼저 보기: [온라인 시뮬레이터](https://boopface.com/hardware/?lang=ko).** 브라우저에서 돌아가는 것이 바로 이 C++ 엔진입니다. 58가지 화면을 바꿔 볼 수 있고 보드는 필요 없습니다.

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="임베디드 시뮬레이터: 보드 화면 속 눈, 표정 버튼, 화면 목록" width="100%">

## 빠른 시작

**설치**(하나만 고르세요)

- **Arduino IDE**: 라이브러리 매니저에서 **BoopFace Embedded**를 검색합니다.
- **PlatformIO**: `platformio.ini`에 `lib_deps = cxlab/BoopFace@^0.2.3`를 추가합니다.
- **ZIP**: [릴리스 페이지](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)에서 내려받아 "스케치 → 라이브러리 포함하기 → .ZIP 라이브러리 추가"로 설치합니다.

**1분 만에 써 보기**: "파일 → 예제 → BoopFace Embedded"를 엽니다.

- **SerialEyes**는 화면이 필요 없습니다. 시리얼 모니터에 문자로 눈을 그립니다.
- **OledSSD1306**은 0.96인치 128×64 I²C OLED에서 돌아갑니다(먼저 Adafruit SSD1306 라이브러리를 설치하세요).

시리얼 모니터를 115200 보드, "줄 바꿈" 끝으로 맞추고 `success`, `love`, `dizzy` 같은 표정 이름을 입력하면 바뀝니다.

**내 프로그램에 넣기**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160, 픽셀당 1비트
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // pixels를 화면 드라이버에 넘기기
  }
}

// 내 이벤트로 표정 바꾸기:
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

눈은 스스로 깜빡이고 두리번거립니다. 프로그램은 "무슨 일이 있었는지"만 알려 주면 되고, 표정은 엔진이 맡습니다. 카메라나 거리 센서가 있으면 `eyes.lookAt(x, y)`로 그쪽을 보게 하고, `eyes.lookAt(0, 0)`으로 다시 스스로 둘러보게 합니다. 코어는 Arduino에 의존하지 않습니다. 시간, 화면 버퍼, 화면 드라이버는 프로그램이 제공합니다.

## 41가지 표정 전체

| 종류 | 동작 이름 |
| --- | --- |
| 일상 | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| 반응 | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| 대기 | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| 음성 | `listening` `speaking` |
| 개성 | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| 0.2.3 새 표정 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## 현재 상태

실험 버전입니다. 62가지 보드와 화면 조합은 모두 자동 검사에서 컴파일되지만, 아직 모두 실물로 확인하지는 않았습니다. 내 보드에서 돌려 봤다면 "잘 된다" 한마디라도 좋으니 [실기 검증 보고](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml)를 보내 주세요.

이 버전은 눈만 그립니다: 표정, 깜빡임, 두리번거리기, 시선, 대기, 잠들기와 깨어나기. 웹 버전의 머리, 안테나, 드래그, 누르기, 마우스 따라가기는 포함하지 않습니다. 시뮬레이터는 10개 언어를 지원하고, 내보낸 설정의 주석도 고른 언어를 따릅니다.

## 지원 보드와 화면

표정 코어는 독립적인 C++11 라이브러리로, ESP32, Arduino, 브라우저, 특정 화면 드라이버에 의존하지 않으며 내부에서 힙을 할당하지 않습니다. ESP32와 Raspberry Pi Pico가 첫 참조 구현이며, 다른 마이크로컨트롤러도 디스플레이 어댑터를 작성하면 쓸 수 있습니다.

아래 각 행은 `platformio.ini`의 빌드 환경으로, 모두 62개이며 전부 CI에서 빌드됩니다. 「상태」 열은 **빌드 통과**와 **실기 검증**을 구분합니다. 지금은 모두 빌드 통과일 뿐 실물에서 확인한 것은 아직 없습니다. 실기 검증 보고가 오면 「실기 검증 ✓」로 바꿉니다.

**범용 화면 모듈, 직접 배선**(ESP32-S3-DevKitC-1, 배선은 아래 참조)

| 빌드 환경 | 화면 | 상태 |
| --- | --- | --- |
| `esp32-s3-st7789` | ST7789 1.3″ / 1.54″, 240×240 | 빌드 통과 |
| `esp32-s3-st7789-240x280` / `-240x320` | ST7789V2 1.69″ 240×280 / ST7789 2.0″ 240×320 | 빌드 통과 |
| `esp32-s3-st7789-240x135` / `-320x240` | ST7789 1.14″ / 2.0″, 가로 | 빌드 통과 |
| `esp32-s3-st7735-128x160` / `-160x80` | ST7735 1.8″ / 0.96″ | 빌드 통과 |
| `esp32-s3-gc9a01` | GC9A01 1.28″ 원형, 240×240 | 빌드 통과 |
| `esp32-s3-ili9341` | ILI9341 2.4″ / 2.8″, 320×240 가로 | 빌드 통과 |
| `esp32-s3-st7796` | ST7796S 3.5″ / 4.0″, 480×320 가로 | 빌드 통과 |
| `esp32-s3-ili9488` | ILI9488 3.5″, 480×320 | 빌드 통과 |
| `esp32-ssd1306` / `-128x32` | SSD1306 0.96″ 128×64 / 0.91″ 128×32, I²C, ESP32 Dev Module | 빌드 통과 |
| `esp32-sh1106` | SH1106 1.3″ 128×64, I²C, ESP32 Dev Module | 빌드 통과 |
| `esp32-c3-ssd1306` | SSD1306 0.96″, ESP32-C3 SuperMini (SDA GPIO8, SCL GPIO9) | 빌드 통과 |
| `xiao-s3-ssd1306` | Seeed XIAO ESP32S3 + 확장 보드의 0.96″ OLED | 빌드 통과 |

**xiaozhi AI와 중국 AI 개발 보드**

| 빌드 환경 | 보드 | 상태 |
| --- | --- | --- |
| `lckfb-szp-s3` | LCKFB SZPI ESP32-S3 (立创·实战派, ST7789 2.0″ 320×240) | 빌드 통과 |
| `lckfb-szp-c3` | LCKFB SZPI ESP32-C3 (같은 2.0″ 화면) | 빌드 통과 |
| `atk-dnesp32s3` | ALIENTEK DNESP32S3 (正点原子) + 2.4″ SPI LCD(ATK-MD0240) | 빌드 통과 |
| `xiaozhi-bread-oled` / `-128x32` | xiaozhi AI 브레드보드판(ESP32-S3 + SSD1306, SDA GPIO41, SCL GPIO42) | 빌드 통과 |
| `xingzhi-cube-154` | Xingzhi Cube 1.54″ (星智) | 빌드 통과 |
| 모듈과 공용 | xiaozhi AI 브레드보드 + ST7789 / GC9A01 / ILI9341 컬러 화면: 해당 모듈의 빌드를 쓰고, 핀은 시뮬레이터가 내보내는 설정 파일에 들어감 | 빌드 통과 |

**화면 내장 보드와 키트**(배선 불필요)

| 빌드 환경 | 보드 | 상태 |
| --- | --- | --- |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 (GC9A01 원형) | 빌드 통과 |
| `waveshare-s3-lcd-185` | Waveshare ESP32-S3-Touch-LCD-1.85 (ST77916 360×360 원형) | 빌드 통과 |
| `waveshare-s3-lcd-169` | Waveshare ESP32-S3-Touch-LCD-1.69 (ST7789V2 240×280) | 빌드 통과 |
| `waveshare-s3-lcd-2` | Waveshare ESP32-S3-Touch-LCD-2 (ST7789T3, 320×240 가로) | 빌드 통과 |
| `waveshare-s3-lcd-147` | Waveshare ESP32-S3-LCD-1.47 (ST7789 172×320, 가로) | 빌드 통과 |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 (CO5300 원형) | 빌드 통과 |
| `jc3636w518` | Guition JC3636W518 (ST77916 1.8″ 360×360 원형) | 빌드 통과 |
| `jc3248w535` | Guition JC3248W535 (AXS15231B 3.5″ 320×480) | 빌드 통과 |
| `guition-4848s040` | Guition ESP32-4848S040 (86 box, ST7701S 480×480) | 빌드 통과 |
| `cyd-ili9341` | ESP32-2432S028 (CYD, ILI9341 2.8″) | 빌드 통과 |
| `sunton-3248s035` | ESP32-3248S035 (ST7796 3.5″) | 빌드 통과 |
| `t-display-st7789` / `t-display-s3` | LilyGO T-Display / T-Display-S3 | 빌드 통과 |
| `t-display-s3-long` | LilyGO T-Display-S3-Long (AXS15231B 180×640) * | 빌드 통과 |
| `t-display-s3-amoled` | LilyGO T-Display-S3 AMOLED (RM67162 240×536) * | 빌드 통과 |
| `t-qt-pro` | LilyGO T-QT Pro (GC9107 0.85″) | 빌드 통과 |
| `t-rgb-21` | LilyGO T-RGB 2.1″ (ST7701S 480×480 원형) | 빌드 통과 |
| `xiao-round-display` | Seeed XIAO ESP32S3 + Round Display for XIAO | 빌드 통과 |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | 빌드 통과 |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack Dial / AtomS3 / CoreS3 / StickC Plus2 | 빌드 통과 |
| `m5-core2` / `m5-basic` / `m5-cardputer` | M5Stack Core2 / Core Basic, Gray, Fire / Cardputer | 빌드 통과 |

\* 이 두 화면은 눈 엔진의 상한인 512픽셀보다 넓어서, 눈을 절반 해상도로 그리고 점 하나를 2 × 2로 표시합니다. 시뮬레이터에서도 똑같이 보입니다.

**데스크 로봇**

| 빌드 환경 | 보드 | 상태 |
| --- | --- | --- |
| `esp-sparkbot` | Espressif ESP-SparkBot (ST7789 240×240) | 빌드 통과 |
| `otto-robot` / `otto-robot-camera` | Otto (xiaozhi), 표준판 / 카메라판 | 빌드 통과 |
| `electron-bot` | ElectronBot (xiaozhi, GC9A01 원형) | 빌드 통과 |

**라즈베리 파이 Pico / RP2040과 STM32**

| 빌드 환경 | 보드 | 상태 |
| --- | --- | --- |
| `pico-st7789` | Raspberry Pi Pico + ST7789 240×240 | 빌드 통과 |
| `pico-lcd-13` / `pico-lcd-114` | Pico + Waveshare Pico-LCD-1.3 / Pico-LCD-1.14 (Pico에 바로 꽂음) | 빌드 통과 |
| `pico-ssd1306` | Pico + SSD1306 0.96″ (SDA GP4, SCL GP5) | 빌드 통과 |
| `rp2040-lcd-128` | Waveshare RP2040-LCD-1.28 (GC9A01 원형) | 빌드 통과 |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE + ST7789 240×240, Arduino 헤더에 연결 | 빌드 통과 |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE + SSD1306 | 빌드 통과 |

**사용자 지정 하드웨어**: `custom-esp32s3`, `custom-esp32`, `custom-esp32c3`. 목록에 없는 화면도 드라이버 칩이 ST7789, ST7735, GC9A01, ILI9341, ST7796, ILI9488(SPI) 또는 SSD1306, SH1106(I²C)이면 시뮬레이터의 「펌웨어 → 보드와 배선」에서 칩, 드라이버, 핀을 고르고 설정 파일을 내보낸 뒤 이 세 빌드 중 하나로 빌드할 수 있습니다. 각 드라이버는 CI에서 빌드되지만, 입력한 핀과 설정이 맞는지는 실물에서 해 봐야 압니다.

구성마다 화면 드라이버는 `examples/arduino/boards.h`에 짧은 블록으로 있고 메인 프로그램은 공통입니다. 핀은 제조사 자료와 예제를 따릅니다: Waveshare, LCKFB(立创), LilyGO 공식 예제, Arduino_GFX에 포함된 보드 설정(T-RGB, 86 패널, BOX-3, JC3636W518, JC3248W535, T-Display-S3-Long / AMOLED, T-QT Pro, ESP32-3248S035), ESPHome 기기 페이지(AMOLED 1.75), 오픈소스 xiaozhi-esp32 펌웨어의 보드 파일(LCKFB 실전파, ALIENTEK, xiaozhi 브레드보드, Xingzhi Cube, Otto, ElectronBot, ESP-SparkBot). Waveshare 1.85″ 원형 보드는 패널이 두 종류라 펌웨어가 Waveshare 예제처럼 패널 ID를 읽고 초기화 순서를 고릅니다. 실기에서 확인할 점: ST7735는 버전이 여러 가지입니다(화면이 어긋나면 `INITR_GREENTAB`을 시도). AMOLED는 열 오프셋을 조금 맞춰야 할 수 있습니다. T-RGB는 버전마다 초기화 순서가 다릅니다. 눈은 검은 바탕에 흰색이라 빨강·파랑 순서가 바뀌어도 티가 나지 않습니다. 실물에서 돌려 보셨다면 「실기 검증 보고」 이슈를 올려 주세요. 시뮬레이터에 「커뮤니티 실기 검증」으로 표시됩니다.
**이 버전은 아직 실제 하드웨어로 테스트하지 않았습니다. 빌드 성공과 PC 테스트는 화면 배선, 실제 프레임 레이트, 장치에서의 표시를 보장하지 않습니다.** 웹 버전과 임베디드 버전은 표정 이름과 디자인을 공유하지만 렌더러는 따로입니다. 임베디드 버전은 원래 형상을 20밀리초마다 샘플링해 보간하여 눈의 움직임과 타이밍을 유지합니다. 머리, 안테나, 머리 윤곽에 따른 잘라내기는 그리지 않으며, 저해상도에서는 가장자리에 픽셀화 차이가 있습니다.

## 하드웨어 없이 먼저 PC에서 확인

브라우저로 [온라인 시뮬레이터](https://boopface.com/hardware/?lang=ko)를 엽니다. 개발 보드, Python, Node.js, 컴파일러가 필요 없습니다.

**같은 임베디드 C++ 소스를 WebAssembly로 컴파일한 것**으로, 웹 데모나 별도의 JavaScript 애니메이션이 아닙니다. 동작 41개(0.1의 18개에, 0.2에서 웹 버전 0.9를 따라 추가된 인사, 관찰, 생각, 윙크, 으쓱, 어지러움, 통통 튀기 등 13개와 음성 키트의 듣기·말하기, 0.2.3의 날기·재채기·리듬 등 8개), 자동 순환, 일시 정지와 한 프레임씩 보기, 시선 방향, 5개 그룹(원형, 사각형, 가로형, 개발 키트, OLED) 58가지 화면 프리셋, 가로세로 16–512의 사용자 해상도를 지원합니다. 눈은 기본으로 모서리가 둥글며 `setRoundEyes(false)`로 직각으로 되돌릴 수 있습니다. 전체 표시 또는 잘라서 채우기, 확대·축소, 오프셋, 원형 잘라내기를 설정할 수 있습니다. 브라우저 출력은 실제 배선, 드라이버, 주사율, 성능 테스트를 대신하지 못합니다.

## 시뮬레이터에서 맞추고 바로 보드로

시뮬레이터에서 눈을 마음에 들게 맞추면 코드를 고치지 않고 같은 설정으로 펌웨어를 빌드할 수 있습니다. 이 방법에는 **프로젝트 전체 폴더**(`embedded/`가 들어 있는 폴더)가 필요합니다. [GitHub 페이지](https://github.com/CX-ArtLab/boopface)에서 *Code → Download ZIP*을 고르거나 `git clone`으로 받으세요. Arduino 라이브러리 ZIP에는 `.ino` 예제만 들어 있습니다.

1. 시뮬레이터를 열고 화면을 고릅니다. "펌웨어" 탭의 "보드와 배선"에서 보드를 고르면 배선표가 나옵니다. 목록에 없는 화면은 "사용자 지정"을 고르고 거기서 드라이버와 핀을 입력합니다.
2. 레이아웃, 색상, 프레임 레이트, 깜빡임, 전환을 조정합니다. 화면을 돌려서 장착했다면 90° 회전을 켭니다.
3. "펌웨어" 탭의 `eyes_settings.h` 페이지에서 "설정 파일 다운로드"를 누릅니다("복사"한 뒤 `eyes_settings.h`로 저장해도 됩니다).
4. 파일을 프로젝트 폴더의 `embedded/examples/arduino/` 안 `main.cpp` 옆에 둡니다.
5. [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html)를 설치하고, 프로젝트 맨 위 폴더(`embedded`가 보이는 곳)에서 터미널을 열어 페이지에 표시된 "빌드 명령"을 실행합니다. 예: `pio run -d embedded -e esp32-s3-st7789 -t upload`.

**Arduino IDE**: ZIP으로 라이브러리를 설치하고(스케치 → 라이브러리 포함하기 → .ZIP 라이브러리 추가) "파일 → 예제 → BoopFace Embedded"의 SerialEyes나 OledSSD1306을 엽니다. 이 두 예제는 `eyes_settings.h`를 읽지 않습니다. 시뮬레이터에서 맞춘 설정을 쓰려면 위 단계를 따르세요.

| `eyes_settings.h`의 설정 | 시뮬레이터 항목 |
| --- | --- |
| `EYES_MAX_FPS`, `EYES_AUTO_BLINK`, `EYES_IDLE_GAZE`, `EYES_TRANSITION_MS` | 프레임 레이트 상한, 깜빡임, 두리번거리기, 전환 |
| `EYES_FIT_COVER`, `EYES_ZOOM`, `EYES_OFFSET_X`, `EYES_OFFSET_Y` | 레이아웃: 전체 표시 또는 채우기, 크기, 위치 |
| `EYES_INK_RGB`, `EYES_BACKGROUND_RGB` | 눈과 배경 색상, 또는 고른 배색(컬러 화면만) |
| `EYES_TURN` | 화면 90° 회전. 눈이 위아래로 뒤집혀 보이면 `3`을 `1`로 변경 |
| `EYES_FULL_PANEL` | 1.3인치 사각 참조 화면에서 가운데 240×160 대신 화면 전체 사용 |
| `EYES_PIN_SCK`, `EYES_PIN_SDA` 등 `EYES_PIN_*` | 고른 보드(xiaozhi 브레드보드 등)나 사용자 지정 하드웨어의 핀 |
| `EYES_CUSTOM_DRIVER`, `EYES_PANEL_W`, `EYES_PANEL_H`, `EYES_ROTATION` | 사용자 지정 하드웨어의 드라이버, 화면 크기, 방향 |

이 파일이 없으면 펌웨어는 기본 설정을 쓰며, 파일은 git에 커밋되지 않습니다. 시선 따라가기는 보드에 카메라나 거리 센서가 있어야 하므로 내보내기에 포함되지 않습니다. 라이브러리의 `GazeTracker`(`lib/BoopFace/src/BoopFaceGaze.h`)가 센서가 알려 준 목표 위치를 받습니다.

## 배선

아래는 GPIO 번호이며 핀 헤더의 물리적 순서가 아닙니다. 로직 레벨과 전원이 3.3 V와 호환되고 CS/DC/RST가 나와 있는 화면 모듈을 쓰세요. 화면이 달린 개발 보드는 회로도에 맞게 설정을 바꿔야 합니다.

| ST7789 핀 | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13 (PA5) |
| MOSI / SDA | GPIO11 | GP19 | D11 (PA7) |
| CS | GPIO10 | GP17 | D10 (PB6) |
| DC | GPIO9 | GP20 | D9 (PC7) |
| RST / RES | GPIO8 | GP21 | D8 (PA9) |
| VCC | 3.3 V | 3.3 V | 3V3 |
| GND | GND | GND | GND |

MISO는 연결하지 않습니다. 백라이트는 화면 모듈 설명에 따라 배선하세요. 예제는 백라이트 핀을 제어하지 않습니다.

xiaozhi AI 브레드보드판(xiaozhi-esp32의 bread-compact-wifi-lcd) 컬러 화면 배선: SCK → GPIO21, MOSI → GPIO47, CS → GPIO41, DC → GPIO40, RST → GPIO45, 백라이트 → GPIO42. 시뮬레이터에서 화면을 고르고 보드를 "xiaozhi 브레드보드"로 고르면, 내려받은 설정 파일에 이 핀이 들어갑니다. 빌드 명령은 일반 모듈과 같습니다.

ESP32 OLED 예제: SDA → GPIO21, SCL → GPIO22, VCC → 호환 모듈의 3.3 V, GND → GND. 모듈 주소가 다르면 `0x3C`를 바꿉니다.

STM32 Black Pill의 OLED: SDA → PB7, SCL → PB6. USB 케이블로 DFU 모드에서 업로드하고(BOOT0을 누른 채 NRST를 한 번 누름), 시리얼 명령도 같은 USB 케이블로 보냅니다. NUCLEO는 보드의 ST-LINK USB 포트로 업로드와 시리얼 통신을 합니다.

## 빌드와 사용

PlatformIO를 설치하고 프로젝트 루트에서 해당 명령을 실행합니다:

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

시뮬레이터에서 맞춘 설정으로 빌드하려면 [시뮬레이터에서 맞추고 바로 보드로](#시뮬레이터에서-맞추고-바로-보드로)를 보세요.

모든 보드가 같은 표정 라이브러리를 쓰고, 다른 것은 화면 드라이버의 작은 부분뿐입니다. 프로젝트를 깔끔하게 하려면 `platformio.ini`에서 내 보드의 `[env:...]`와 `examples/arduino/boards.h`의 해당 블록만 남기고 나머지는 지워도 됩니다.

내 보드와 배선에 맞는 환경만 업로드합니다. 예:

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

시리얼로 영어 동작 이름을 줄바꿈과 함께 보냅니다:

- `love`: 하트.
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`: 새 동작으로 바뀔 때까지 이어지는 대기(회전, 감싸기, 물결, 꽃, 십자, 원과 사각).
- `listening` / `speaking`: 음성 키트의 듣기와 말하기. 새 동작이 올 때까지 이어집니다. 프로그램에서 `setVoiceLevel()`로 음량을 넘길 수 있습니다.
- `success` / `failure`: 작업 성공 또는 실패.
- `wary` / `inspect` / `angry` / `refuse`: 경계, 살펴보기, 화남, 거절.
- `sleep` / `wake`: 잠들기, 깨기.
- `gaze -0.5 0.2`: 프로그램에서 시선 방향을 지정합니다. 좌표 범위는 `[-1,1]`. 시선 폭은 `EyesConfig::gazeRange`(실행 중에는 `setGazeRange()`)로 정합니다. `Small`은 원래의 8 × 6, `Medium`(기본)은 20 × 18로 표정 영역 가장자리까지, `Large`는 30 × 21로 가장자리를 조금 넘습니다. 가장자리에 가까워지면 웹 버전과 같은 공식으로 눈이 가늘어지고 안쪽으로 모여 옆을 보는 것처럼 보입니다. 시선이 가운데면 세 단계 모두 같은 모습입니다.
- `look off` / `look on`: 쉬는 동안 눈이 가끔 스스로 주위를 둘러봐요(기본 켜짐, `EyesConfig::idleGaze` 또는 실행 중 `setIdleGaze()`). `look off`이면 정면만 봅니다. `gaze`로 가운데가 아닌 방향을 주면 프로그램이 넘겨받아 유지하고, `gaze 0 0`이면 다시 스스로 둘러봅니다.
- `demo`: 모든 동작을 차례로 재생합니다. 유효한 수동 동작이 오면 순환이 멈춥니다.
- `reset`: 대기 상태로 돌아갑니다.
- `help`: 명령 목록.

그 밖에 `idle`, `bored`, `input`, `affirm`, `surprise`, `random`, 그리고 0.2에서 추가된 `observe`, `think`, `ponder`, `bow`, `shake`, `wink`, `smug`, `bounce`, `smug-bounce`, `dizzy`가 있습니다. 0.5의 옛 이름(`send`, `warning`, `blocked`, `error` 등)은 1.0까지 쓸 수 있으며, 대응표는 영어 설명을 보세요.

0.2.3에서 추가: `fly-left`, `fly-right`, `fly-up`, `fly-down`, `sneeze`, `puppy-eyes`, `doze`, `beat`. 웹 버전 0.10의 새 표정과 같습니다.

## 내 장치에 넣기

라이브러리는 `embedded/lib/BoopFace`에 있습니다. Arduino에서는 이 디렉터리를 내 `libraries` 폴더에 복사하거나, [임베디드 릴리스 페이지](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3)에서 `BoopFace-Embedded-0.2.3.zip`을 내려받아 "스케치 → 라이브러리 포함하기 → .ZIP 라이브러리 추가"로 설치합니다. Arduino 라이브러리 관리자에서 **BoopFace Embedded**를 검색해 설치할 수도 있습니다. 다른 C++11 환경에서는 라이브러리의 `src` 디렉터리 전체를 컴파일하면 됩니다.

[PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace)에 `cxlab/BoopFace`가 등록되어 있습니다. `platformio.ini`의 환경에 추가하세요:

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

라이브러리에는 Arduino IDE 예제가 두 개 있으며 "파일 → 예제 → BoopFace Embedded"에 있습니다. **SerialEyes**는 시리얼 모니터에 문자로 눈을 그려 화면이 필요 없고, **OledSSD1306**은 0.96인치 128×64 I²C OLED에서 동작합니다(먼저 Adafruit SSD1306 라이브러리 설치). 두 예제 모두 시리얼 모니터에 동작 이름을 입력하면 재생합니다. CI에서 ESP32와 RP2040용으로 빌드합니다.

그리기 코어에는 Adafruit 라이브러리가 필요 없고, 예제의 디스플레이 드라이버에만 필요합니다.

여러분의 프로그램은 계속 증가하는 밀리초 시간을 주고, `eyes.update(nowMs)`를 호출하고, 새로 만들어진 비트맵을 화면 드라이버에 넘깁니다. 32비트 카운터가 한 바퀴 도는 것도 지원합니다. 여러 시계를 섞거나 여러 작업에서 보호 없이 같은 인스턴스를 다루지 마세요.

240×160 눈 캔버스는 4,800바이트, TFT 예제는 색 변환용 행 버퍼로 480바이트가 더 필요합니다. 128×64 캔버스는 1,024바이트이고 OLED 드라이버는 자체 표시 버퍼도 가집니다. 이 숫자에는 시스템, 드라이버, 다른 인스턴스의 메모리가 포함되지 않습니다. 원래 동작의 읽기 전용 형상 표가 플래시를 약 80 KB 쓰며, 힙은 할당하지 않습니다. 예제의 상한은 25 FPS이며 실제 프레임 레이트는 직접 측정해야 합니다.

출력은 행 단위, 각 바이트의 상위 비트부터 채우는 1비트 비트맵이며, 각 행은 바이트 단위로 올림됩니다. SSD1306 고유의 페이지 형식이 아니며 예제는 드라이버의 `drawBitmap()`으로 변환합니다. 색은 호스트 프로그램이 정하므로 흑백 OLED에도, 컬러 화면에서 눈 색을 바꾸는 데도 쓸 수 있습니다.

실행 중에 `setTiming(maxFps, autoBlink, transitionMs)`로 프레임 속도, 자동 깜박임, 전환 시간을 바꿀 수 있습니다. 재생 중인 동작은 처음부터 다시 시작하지 않으며, 값의 범위는 `begin()`과 같습니다. `stopWaiting(nowMs)`는 대기만 끝내고 다른 동작에는 영향을 주지 않습니다. 새 동작은 이전 동작을 바로 대체합니다. 전체 API는 [영어 설명](README.md#actions-and-lifecycle)을 보세요.

PC에서 코어 검사: `bash embedded/tools/test-native.sh`(GCC/Clang 주소 및 정의되지 않은 동작 검사). CI는 별도로 62개 참조 구성을 모두 컴파일합니다. 컴파일만 하며 실기기 테스트는 아닙니다.

**하나의 제품을 여러 플랫폼으로. 표정은 프로젝트 자체에 속하고, ESP32는 그 입구 중 하나입니다.**
