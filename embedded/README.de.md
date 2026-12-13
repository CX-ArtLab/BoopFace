# BoopFace Embedded

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English · vollständige API-Referenz](README.md) · [Zurück zum Hauptprojekt](../docs/README.de.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: dieselben Augenausdrücke auf Bildschirmen mit ESP32, STM32 und Raspberry Pi Pico">
</p>

**Ausdrucksstarke Roboteraugen für kleine Bildschirme.** 41 Ausdrücke mit weichen Übergängen; in Ruhe blinzeln die Augen und schauen von selbst umher. Für ESP32, ESP32-S3, ESP32-C3, STM32 und Raspberry Pi Pico (RP2040), auf runden, eckigen und länglichen Displays, AMOLED und einfarbigen OLEDs. MIT-Open-Source, auch kommerziell kostenlos.

**Erst anschauen, dann verkabeln: [Online-Simulator](https://boopface.com/hardware/?lang=de).** Im Browser läuft genau diese C++-Engine, auf 58 Bildschirmen, ganz ohne Board.

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="Embedded-Simulator: Augen auf einem Board-Display, Ausdrucksknöpfe und Bildschirmliste" width="100%">

## Schnellstart

**Installieren** (eine Variante reicht)

- **Arduino IDE**: Bibliotheksverwalter öffnen und nach **BoopFace Embedded** suchen.
- **PlatformIO**: `lib_deps = cxlab/BoopFace@^0.2.3` in `platformio.ini` eintragen.
- **ZIP**: von der [Release-Seite](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) laden und über *Sketch → Bibliothek einbinden → .ZIP-Bibliothek hinzufügen* installieren.

**In einer Minute ausprobieren**: *Datei → Beispiele → BoopFace Embedded* öffnen.

- **SerialEyes** braucht kein Display: Die Augen erscheinen als Text im seriellen Monitor.
- **OledSSD1306** läuft auf einem 0,96″-I²C-OLED mit 128×64 (vorher die Bibliothek Adafruit SSD1306 installieren).

Den seriellen Monitor auf 115200 Baud mit Zeilenende „Neue Zeile“ stellen und einen Ausdrucksnamen eingeben, etwa `success`, `love` oder `dizzy`.

**Im eigenen Programm**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160, 1 Bit pro Pixel
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // pixels an den Displaytreiber übergeben
  }
}

// Eigene Ereignisse steuern das Gesicht:
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

Die Augen blinzeln und schauen von selbst umher. Dein Programm sagt nur, was passiert ist; um das Gesicht kümmert sich die Engine. Mit einer Kamera oder einem Abstandssensor dreht `eyes.lookAt(x, y)` den Blick dorthin, `eyes.lookAt(0, 0)` lässt ihn wieder umherschauen. Der Kern hängt nicht von Arduino ab: Uhr, Pixelpuffer und Displaytreiber kommen aus deinem Programm.

## Alle 41 Ausdrücke

| Art | Namen |
| --- | --- |
| Alltag | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| Rückmeldung | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| Warten | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| Stimme | `listening` `speaking` |
| Charakter | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| Neu in 0.2.3 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## Aktueller Stand

Experimentell. Alle 62 Kombinationen aus Board und Display kompilieren in den automatischen Prüfungen, aber noch nicht alle sind auf echter Hardware getestet. Wenn du es auf deinem Board ausprobierst, hilft ein [Hardware-Bericht](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml) sehr, auch nur ein „läuft“.

Diese Version zeichnet nur die Augen: Ausdrücke, Blinzeln, Umherschauen, Blickrichtung, Warten, Schlafen und Aufwachen. Kopf, Antenne, Ziehen, Drücken und Mausverfolgung der Web-Version sind nicht dabei. Den Simulator gibt es in 10 Sprachen; die Kommentare der exportierten Einstellungen folgen der gewählten Sprache.

## Unterstützte Boards und Displays

Der Ausdruckskern ist eine eigenständige C++11-Bibliothek: unabhängig von ESP32, Arduino, Browser oder einem bestimmten Bildschirmtreiber, und ohne dynamische Speicherbelegung. ESP32 und Raspberry Pi Pico sind die ersten Referenz-Anbindungen; andere Mikrocontroller funktionieren mit einem eigenen Bildschirmadapter.

Jede Zeile ist eine Build-Umgebung aus `platformio.ini`: 62 insgesamt, alle kompilieren im CI. Die Spalte **Status** unterscheidet *kompiliert* von *auf Hardware getestet*: Derzeit kompilieren alle nur, keine wurde schon auf echter Hardware geprüft; mit eingehenden Hardware-Berichten wird daraus „Auf Hardware getestet ✓“.

**Einzelne Displaymodule, selbst verdrahtet** (ESP32-S3-DevKitC-1, Verdrahtung siehe unten)

| Build-Umgebung | Display | Status |
| --- | --- | --- |
| `esp32-s3-st7789` | ST7789 1.3″ / 1.54″, 240×240 | Kompiliert |
| `esp32-s3-st7789-240x280` / `-240x320` | ST7789V2 1.69″ 240×280 / ST7789 2.0″ 240×320 | Kompiliert |
| `esp32-s3-st7789-240x135` / `-320x240` | ST7789 1.14″ / 2.0″, quer | Kompiliert |
| `esp32-s3-st7735-128x160` / `-160x80` | ST7735 1.8″ / 0.96″ | Kompiliert |
| `esp32-s3-gc9a01` | GC9A01 1.28″ rund, 240×240 | Kompiliert |
| `esp32-s3-ili9341` | ILI9341 2.4″ / 2.8″, 320×240 quer | Kompiliert |
| `esp32-s3-st7796` | ST7796S 3.5″ / 4.0″, 480×320 quer | Kompiliert |
| `esp32-s3-ili9488` | ILI9488 3.5″, 480×320 | Kompiliert |
| `esp32-ssd1306` / `-128x32` | SSD1306 0.96″ 128×64 / 0.91″ 128×32, I²C, ESP32 Dev Module | Kompiliert |
| `esp32-sh1106` | SH1106 1.3″ 128×64, I²C, ESP32 Dev Module | Kompiliert |
| `esp32-c3-ssd1306` | SSD1306 0.96″, ESP32-C3 SuperMini (SDA GPIO8, SCL GPIO9) | Kompiliert |
| `xiao-s3-ssd1306` | Seeed XIAO ESP32S3 + 0.96″-OLED auf dem Erweiterungsboard | Kompiliert |

**xiaozhi AI und chinesische KI-Boards**

| Build-Umgebung | Board | Status |
| --- | --- | --- |
| `lckfb-szp-s3` | LCKFB SZPI ESP32-S3 (立创·实战派, ST7789 2.0″ 320×240) | Kompiliert |
| `lckfb-szp-c3` | LCKFB SZPI ESP32-C3 (gleiches 2.0″-Display) | Kompiliert |
| `atk-dnesp32s3` | ALIENTEK DNESP32S3 (正点原子) mit 2.4″-SPI-LCD (ATK-MD0240) | Kompiliert |
| `xiaozhi-bread-oled` / `-128x32` | xiaozhi-AI-Steckbrett (ESP32-S3 + SSD1306, SDA GPIO41, SCL GPIO42) | Kompiliert |
| `xingzhi-cube-154` | Xingzhi Cube 1.54″ (星智) | Kompiliert |
| Modul-Builds | xiaozhi-AI-Steckbrett mit ST7789-/GC9A01-/ILI9341-Farbdisplay: Build des Moduls, Pins in der vom Simulator exportierten Einstellungsdatei | Kompiliert |

**Boards und Kits mit eingebautem Display** (ohne Verdrahtung)

| Build-Umgebung | Board | Status |
| --- | --- | --- |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 (GC9A01 rund) | Kompiliert |
| `waveshare-s3-lcd-185` | Waveshare ESP32-S3-Touch-LCD-1.85 (ST77916 360×360 rund) | Kompiliert |
| `waveshare-s3-lcd-169` | Waveshare ESP32-S3-Touch-LCD-1.69 (ST7789V2 240×280) | Kompiliert |
| `waveshare-s3-lcd-2` | Waveshare ESP32-S3-Touch-LCD-2 (ST7789T3, 320×240 quer) | Kompiliert |
| `waveshare-s3-lcd-147` | Waveshare ESP32-S3-LCD-1.47 (ST7789 172×320, quer) | Kompiliert |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 (CO5300 rund) | Kompiliert |
| `jc3636w518` | Guition JC3636W518 (ST77916 1.8″ 360×360 rund) | Kompiliert |
| `jc3248w535` | Guition JC3248W535 (AXS15231B 3.5″ 320×480) | Kompiliert |
| `guition-4848s040` | Guition ESP32-4848S040 (86 box, ST7701S 480×480) | Kompiliert |
| `cyd-ili9341` | ESP32-2432S028 (CYD, ILI9341 2.8″) | Kompiliert |
| `sunton-3248s035` | ESP32-3248S035 (ST7796 3.5″) | Kompiliert |
| `t-display-st7789` / `t-display-s3` | LilyGO T-Display / T-Display-S3 | Kompiliert |
| `t-display-s3-long` | LilyGO T-Display-S3-Long (AXS15231B 180×640) * | Kompiliert |
| `t-display-s3-amoled` | LilyGO T-Display-S3 AMOLED (RM67162 240×536) * | Kompiliert |
| `t-qt-pro` | LilyGO T-QT Pro (GC9107 0.85″) | Kompiliert |
| `t-rgb-21` | LilyGO T-RGB 2.1″ (ST7701S 480×480 rund) | Kompiliert |
| `xiao-round-display` | Seeed XIAO ESP32S3 + Round Display for XIAO | Kompiliert |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | Kompiliert |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack Dial / AtomS3 / CoreS3 / StickC Plus2 | Kompiliert |
| `m5-core2` / `m5-basic` / `m5-cardputer` | M5Stack Core2 / Core Basic, Gray, Fire / Cardputer | Kompiliert |

\* Diese beiden Displays sind breiter als die 512 Pixel, bis zu denen die Augen reichen; die Augen werden halb so groß gezeichnet und jeder Punkt 2 × 2 gezeigt, genau wie im Simulator.

**Tischroboter**

| Build-Umgebung | Board | Status |
| --- | --- | --- |
| `esp-sparkbot` | Espressif ESP-SparkBot (ST7789 240×240) | Kompiliert |
| `otto-robot` / `otto-robot-camera` | Otto (xiaozhi), Standard / Kamera-Version | Kompiliert |
| `electron-bot` | ElectronBot (xiaozhi, GC9A01 rund) | Kompiliert |

**Raspberry Pi Pico / RP2040 und STM32**

| Build-Umgebung | Board | Status |
| --- | --- | --- |
| `pico-st7789` | Raspberry Pi Pico + ST7789 240×240 | Kompiliert |
| `pico-lcd-13` / `pico-lcd-114` | Pico + Waveshare Pico-LCD-1.3 / Pico-LCD-1.14 (wird auf den Pico gesteckt) | Kompiliert |
| `pico-ssd1306` | Pico + SSD1306 0.96″ (SDA GP4, SCL GP5) | Kompiliert |
| `rp2040-lcd-128` | Waveshare RP2040-LCD-1.28 (GC9A01 rund) | Kompiliert |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE + ST7789 240×240, an der Arduino-Leiste | Kompiliert |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE + SSD1306 | Kompiliert |

**Eigene Hardware**: `custom-esp32s3`, `custom-esp32`, `custom-esp32c3`. Für ein Display, das nicht in der Liste steht: Ist sein Treiberchip ST7789, ST7735, GC9A01, ILI9341, ST7796 oder ILI9488 (SPI) bzw. SSD1306 oder SH1106 (I²C), im Simulator unter *Firmware → Board und Verdrahtung* Chip, Treiber und Pins wählen, die Einstellungsdatei exportieren und mit einem dieser drei Builds kompilieren. Jeder Treiber kompiliert im CI; ob Pins und Einstellungen stimmen, zeigt erst die echte Hardware.

`examples/arduino/boards.h` enthält pro Konfiguration einen kleinen Display-Adapter; das Hauptprogramm ist gemeinsam. Die Pins folgen den Unterlagen und Beispielen der Hersteller: Beispiele von Waveshare, LCKFB und LilyGO, die in Arduino_GFX 1.4.9 enthaltenen Board-Konfigurationen (T-RGB, 86er-Panel, BOX-3, JC3636W518, JC3248W535, T-Display-S3-Long und AMOLED, T-QT Pro, ESP32-3248S035), die ESPHome-Geräteseite (AMOLED 1.75) und die Board-Dateien der offenen xiaozhi-esp32-Firmware (LCKFB SZPI, ALIENTEK, xiaozhi-Steckbrett, Xingzhi Cube, Otto, ElectronBot, ESP-SparkBot). Das runde Waveshare-1.85″-Board gibt es mit zwei Panel-Versionen; wie Waveshares Beispiel liest die Firmware die Panel-ID und wählt die passende Startsequenz. Auf echter Hardware zu prüfen: ST7735-Boards gibt es in mehreren Varianten (bei verschobenem Bild `INITR_GREENTAB` probieren); der CO5300 braucht eventuell einen kleinen Spaltenversatz; T-RGB-Revisionen unterscheiden sich in der ST7701-Initialisierung. Die Augen sind weiß auf schwarz, vertauschtes Rot/Blau fällt also nicht auf. Wenn du eines davon auf echter Hardware laufen lässt, eröffne bitte ein *Hardware report*-Issue, damit der Simulator es als von der Community geprüft markieren kann.
**Diese Version wurde noch nicht auf echter Hardware getestet. Erfolgreiches Bauen und Tests am Rechner bestätigen weder Verdrahtung noch echte Bildrate noch die Darstellung auf dem Gerät.** Web- und Embedded-Version teilen Ausdrucksnamen und Design, zeichnen aber unterschiedlich: Die Embedded-Version tastet die ursprüngliche Geometrie alle 20 ms ab und interpoliert, sodass Bewegung und Timing der Augen erhalten bleiben. Kopf, Antenne und das Zuschneiden an der Kopfkontur werden nicht gezeichnet, und bei niedriger Auflösung wirken die Kanten pixelig.

## Erst am Rechner ansehen, ohne Hardware

Öffne den [Online-Simulator](https://boopface.com/hardware/?lang=de) im Browser. Kein Board, kein Python, kein Node.js und kein Compiler nötig.

Es ist **derselbe Embedded-C++-Code, nach WebAssembly kompiliert**, nicht die Web-Demo oder eine andere JavaScript-Animation. Es gibt 41 Aktionen (die 18 aus 0.1 plus 13, die 0.2 aus der Web-Version 0.9 übernimmt, etwa Verbeugen, Beobachten, Nachdenken, Zwinkern, selbstzufrieden, schwindelig und Hüpfen, dazu Zuhören und Sprechen aus dem Sprach-Kit, und die 8 aus 0.2.3, etwa Fliegen, Niesen und Takt), automatischen Durchlauf, Pause und Einzelbild, Blickrichtung, 58 vorgefertigte Bildschirme in fünf Gruppen (rund, quadratisch, Leiste, Entwicklungskits und OLED) und eigene Auflösungen von 16 bis 512 pro Achse. Die Augen sind standardmäßig abgerundet; `setRoundEyes(false)` bringt die geraden Schnitte zurück. Einstellbar sind ganz anzeigen oder zuschneiden zum Füllen, Zoom, Versatz und runder Zuschnitt. Die Ausgabe im Browser ersetzt keine Tests von Verdrahtung, Treiber, Bildwiederholrate und Leistung auf echter Hardware.

## Im Simulator einstellen, direkt aufs Board

Stell die Augen im Simulator nach deinem Geschmack ein und baue die Firmware mit genau diesen Einstellungen, ohne Code zu ändern. Dieser Weg braucht den **vollständigen Projektordner** (den mit `embedded/`): Wähle auf der [GitHub-Seite](https://github.com/CX-ArtLab/boopface) *Code → Download ZIP* oder nutze `git clone`. Das ZIP der Arduino-Bibliothek enthält nur die `.ino`-Beispiele.

1. Öffne den Simulator und wähle deinen Bildschirm. Im Reiter **Firmware** wählst du unter *Board und Verdrahtung* das Board und siehst die Verdrahtungstabelle. Steht dein Display nicht in der Liste, wähle *Eigene Größe* und trage dort Treiber und Pins ein.
2. Stelle Layout, Farben, Bildrate, Blinzeln und Übergänge ein; ist der Bildschirm gedreht eingebaut, drehe ihn um 90°.
3. Zurück im Reiter **Firmware**, auf der Seite `eyes_settings.h`, klicke auf **Einstellungsdatei laden** (oder auf **Kopieren** und speichere den Text als `eyes_settings.h`).
4. Lege die Datei im Projektordner nach `embedded/examples/arduino/`, neben `main.cpp`.
5. Installiere [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html), öffne ein Terminal im obersten Ordner des Projekts (dem, in dem `embedded` liegt) und führe den auf der Seite gezeigten Build-Befehl aus, zum Beispiel `pio run -d embedded -e esp32-s3-st7789 -t upload`.

**Arduino IDE**: Installiere die Bibliothek aus dem ZIP (*Sketch → Bibliothek einbinden → .ZIP-Bibliothek hinzufügen*) und öffne *Datei → Beispiele → BoopFace Embedded* (SerialEyes, OledSSD1306). Diese beiden Beispiele lesen `eyes_settings.h` nicht; für die Einstellungen aus dem Simulator folge den Schritten oben.

| Einstellung in `eyes_settings.h` | Element im Simulator |
| --- | --- |
| `EYES_MAX_FPS`, `EYES_AUTO_BLINK`, `EYES_IDLE_GAZE`, `EYES_TRANSITION_MS` | Bildraten-Obergrenze, Blinzeln, Umherschauen, Übergänge |
| `EYES_FIT_COVER`, `EYES_ZOOM`, `EYES_OFFSET_X`, `EYES_OFFSET_Y` | Layout: einpassen oder füllen, Größe, Position |
| `EYES_INK_RGB`, `EYES_BACKGROUND_RGB` | Augen- und Hintergrundfarbe oder eine Palette (nur Farbbildschirme) |
| `EYES_TURN` | Bildschirm um 90° drehen; stehen die Augen auf dem Kopf, `3` durch `1` ersetzen |
| `EYES_FULL_PANEL` | Auf dem quadratischen 1,3″-Referenzbildschirm das ganze Panel statt des 240×160-Streifens nutzen |
| `EYES_PIN_SCK`, `EYES_PIN_SDA` und die übrigen `EYES_PIN_*` | Pins des gewählten Boards (etwa xiaozhi-Steckbrett) oder deiner eigenen Hardware |
| `EYES_CUSTOM_DRIVER`, `EYES_PANEL_W`, `EYES_PANEL_H`, `EYES_ROTATION` | Eigene Hardware: Treiber, Displaygröße und Ausrichtung |

Ohne diese Datei nutzt die Firmware ihre Standardwerte, und git ignoriert sie. Blickverfolgung braucht eine Kamera oder einen Abstandssensor am Board und ist deshalb nicht Teil des Exports: Der `GazeTracker` der Bibliothek (`lib/BoopFace/src/BoopFaceGaze.h`) nimmt die Zielposition auf, die dein Sensor meldet.

## Verdrahtung

Das sind GPIO-Nummern, nicht die physische Position an der Stiftleiste. Nutze ein Bildschirmmodul, das bei Logik und Versorgung 3,3 V verträgt und CS/DC/RST herausführt; Boards mit eingebautem Bildschirm brauchen eine eigene Konfiguration nach ihrem Schaltplan.

| ST7789-Pin | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13 (PA5) |
| MOSI / SDA | GPIO11 | GP19 | D11 (PA7) |
| CS | GPIO10 | GP17 | D10 (PB6) |
| DC | GPIO9 | GP20 | D9 (PC7) |
| RST / RES | GPIO8 | GP21 | D8 (PA9) |
| VCC | 3,3 V | 3,3 V | 3V3 |
| GND | GND | GND | GND |

MISO wird nicht angeschlossen. Die Hintergrundbeleuchtung nach der Moduldokumentation verdrahten; das Beispiel steuert diesen Pin nicht.

Die Steckbrett-Version von xiaozhi AI (bread-compact-wifi-lcd in xiaozhi-esp32) verdrahtet ein Farbdisplay so: SCK → GPIO21, MOSI → GPIO47, CS → GPIO41, DC → GPIO40, RST → GPIO45, Hintergrundlicht → GPIO42. Im Simulator das Display wählen und als Board *xiaozhi-Steckbrett*: Die geladene Einstellungsdatei enthält diese Pins; der Build-Befehl ist derselbe wie beim Modul.

OLED-Beispiel mit ESP32: SDA → GPIO21, SCL → GPIO22, VCC → 3,3 V des passenden Moduls, GND → GND; hat das Modul eine andere Adresse, `0x3C` ändern.

OLED am STM32 Black Pill: SDA → PB7, SCL → PB6. Hochladen per USB im DFU-Modus (BOOT0 gedrückt halten und einmal NRST drücken); serielle Befehle laufen über dasselbe USB-Kabel. Das NUCLEO lädt hoch und kommuniziert über den USB-Anschluss seines ST-LINK.

## Bauen und benutzen

Installiere PlatformIO und führe im Projektverzeichnis den passenden Befehl aus:

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

Zum Bauen mit den Einstellungen aus dem Simulator siehe [Im Simulator einstellen, direkt aufs Board](#im-simulator-einstellen-direkt-aufs-board).

Alle Boards nutzen dieselbe Ausdrucksbibliothek; nur der kleine Block des Bildschirmtreibers unterscheidet sich. Für ein aufgeräumtes Projekt behalte nur den `[env:...]`-Abschnitt deines Boards in `platformio.ini` und seinen Block in `examples/arduino/boards.h`, den Rest kannst du löschen.

Lade nur die Umgebung hoch, die zu deinem Board und deiner Verdrahtung passt. Zum Beispiel:

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

Über die serielle Schnittstelle den englischen Aktionsnamen mit Zeilenumbruch senden:

- `love`: Herzen.
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`: dauerhaftes Warten (Drehen, Umrunden, Welle, Blüte, Kreuz, Kreis und Quadrat), bis eine andere Aktion es ablöst.
- `listening` / `speaking`: Zuhören und Sprechen aus dem Sprach-Kit, bis zur nächsten Aktion; das Programm kann die Lautstärke mit `setVoiceLevel()` übergeben.
- `success` / `failure`: Aufgabe erledigt oder fehlgeschlagen.
- `wary` / `inspect` / `angry` / `refuse`: misstrauisch, prüfen, wütend, ablehnen.
- `sleep` / `wake`: schlafen, aufwachen.
- `gaze -0.5 0.2`: Das Programm legt die Blickrichtung fest, Koordinaten in `[-1,1]`. Die Reichweite bestimmt `EyesConfig::gazeRange` (oder `setGazeRange()` zur Laufzeit): `Small` sind die ursprünglichen 8 × 6, `Medium` (Standard) 20 × 18 bis zum Rand des Gesichtsbereichs, `Large` 30 × 21, etwas darüber hinaus. Am Rand werden die Augen nach der Formel der Web-Version schmaler und rücken nach innen, als würde sich der Kopf drehen; bei mittigem Blick sehen alle drei Stufen gleich aus.
- `look off` / `look on`: In Ruhe schauen die Augen ab und zu von selbst umher (standardmäßig an; `EyesConfig::idleGaze` oder `setIdleGaze()` zur Laufzeit). `look off` lässt sie geradeaus schauen. Ein `gaze` außerhalb der Mitte übernimmt und bleibt; `gaze 0 0` gibt das Umherschauen zurück.
- `demo`: spielt alle Aktionen im Wechsel; eine gültige manuelle Aktion beendet den Durchlauf.
- `reset`: zurück zur Ruhe.
- `help`: listet die Befehle.

Außerdem gibt es `idle`, `bored`, `input`, `affirm`, `surprise`, `random` und seit 0.2 `observe`, `think`, `ponder`, `bow`, `shake`, `wink`, `smug`, `bounce`, `smug-bounce` und `dizzy`. Die alten Namen aus 0.5 (`send`, `warning`, `blocked`, `error` usw.) funktionieren bis 1.0; die Zuordnungstabelle steht in der englischen Dokumentation.

Neu in 0.2.3: `fly-left`, `fly-right`, `fly-up`, `fly-down`, `sneeze`, `puppy-eyes`, `doze`, `beat`, wie die neuen Ausdrücke der Web-Version 0.10.

## In dein eigenes Gerät einbauen

Die Bibliothek liegt in `embedded/lib/BoopFace`. In Arduino diesen Ordner in deinen `libraries`-Ordner kopieren oder `BoopFace-Embedded-0.2.3.zip` von der [Embedded-Release-Seite](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) herunterladen und über *Sketch → Bibliothek einbinden → .ZIP-Bibliothek hinzufügen* installieren. Sie ist auch im Arduino-Bibliotheksverwalter: nach **BoopFace Embedded** suchen. Auf anderen C++11-Plattformen den ganzen `src`-Ordner mitkompilieren.

[PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) führt `cxlab/BoopFace` bereits; in `platformio.ini` zur Umgebung hinzufügen:

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

Die Bibliothek bringt zwei Beispiele für die Arduino IDE mit, unter *Datei → Beispiele → BoopFace Embedded*: **SerialEyes** zeichnet die Augen als Zeichen im seriellen Monitor und braucht keinen Bildschirm; **OledSSD1306** läuft auf einem 0,96″-I²C-OLED mit 128×64 (vorher die Bibliothek Adafruit SSD1306 installieren). In beiden tippt man den Aktionsnamen in den seriellen Monitor. Die CI baut sie für ESP32 und RP2040.

Der Zeichenkern braucht die Adafruit-Bibliotheken nicht; nur die Bildschirmtreiber im Beispiel nutzen sie.

Dein Programm liefert eine stetig steigende Zeit in Millisekunden, ruft `eyes.update(nowMs)` auf und gibt die neue Bitmap an den Bildschirmtreiber. Der Überlauf des 32-Bit-Zählers wird unterstützt; mische keine verschiedenen Uhren und greife nicht ohne Schutz aus mehreren Tasks auf dieselbe Instanz zu.

Die Augenfläche mit 240×160 braucht 4.800 Byte, das TFT-Beispiel weitere 480 Byte für die Farbumrechnungszeile; die Fläche mit 128×64 braucht 1.024 Byte, und der OLED-Treiber hat zusätzlich seinen eigenen Puffer. Diese Zahlen enthalten weder System noch Treiber noch weitere Instanzen. Die schreibgeschützten Geometrietabellen der Original-Aktionen belegen etwa 80 KB Flash, dynamischer Speicher wird nicht belegt. Das Beispiel ist auf 25 FPS begrenzt; die echte Bildrate muss gemessen werden.

Die Ausgabe ist eine 1-Bit-Bitmap zeilenweise, höchstwertiges Bit zuerst in jedem Byte, jede Zeile auf ganze Bytes aufgerundet. Das ist nicht das native Seitenformat des SSD1306; das Beispiel wandelt mit `drawBitmap()` des Treibers um. Die Farbe vergibt das Hostprogramm, daher passt es für einfarbige OLEDs ebenso wie für andere Augenfarben auf Farbbildschirmen.

Im laufenden Betrieb ändert `setTiming(maxFps, autoBlink, transitionMs)` Bildrate, automatisches Blinzeln und Übergangszeit, ohne die laufende Aktion neu zu starten; es gelten dieselben Bereiche wie bei `begin()`. `stopWaiting(nowMs)` beendet nur das Warten und lässt andere Aktionen unberührt; eine neue Aktion ersetzt die vorige sofort. Die vollständige API steht in der [englischen Anleitung](README.md#actions-and-lifecycle).

Den Kern am Rechner prüfen: `bash embedded/tools/test-native.sh` (mit den Address- und Undefined-Behavior-Sanitizern von GCC/Clang). Die CI kompiliert zusätzlich alle 62 Referenzkonfigurationen; das ist nur ein Kompiliertest, kein Test auf echter Hardware.

**Ein Produkt auf vielen Plattformen: Die Ausdrücke gehören zum Projekt, und der ESP32 ist nur einer der Zugänge.**
