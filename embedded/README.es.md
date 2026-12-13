# BoopFace Embedded

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English · referencia completa de la API](README.md) · [Volver al proyecto principal](../docs/README.es.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: las mismas expresiones de ojos en pantallas de ESP32, STM32 y Raspberry Pi Pico">
</p>

**Ojos de robot expresivos para pantallas pequeñas.** 41 expresiones con transiciones suaves; en reposo parpadean y miran alrededor por sí solos. Para ESP32, ESP32-S3, ESP32-C3, STM32 y Raspberry Pi Pico (RP2040), en pantallas redondas, cuadradas y alargadas, AMOLED y OLED monocromas. Código abierto MIT, gratis también para uso comercial.

**Míralo antes de cablear nada: [simulador en línea](https://boopface.com/hardware/?lang=es).** Ejecuta en el navegador este mismo motor C++ en 58 pantallas, sin placa.

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="Simulador embebido: ojos en la pantalla de una placa, botones de expresiones y lista de pantallas" width="100%">

## Para empezar

**Instalar** (elige una forma)

- **Arduino IDE**: abre el Gestor de bibliotecas y busca **BoopFace Embedded**.
- **PlatformIO**: añade `lib_deps = cxlab/BoopFace@^0.2.3` en `platformio.ini`.
- **ZIP**: descárgalo de la [página de la versión](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) e instálalo con *Programa → Incluir biblioteca → Añadir biblioteca .ZIP*.

**Pruébalo en un minuto**: abre *Archivo → Ejemplos → BoopFace Embedded*.

- **SerialEyes** no necesita pantalla: dibuja los ojos con texto en el Monitor serie.
- **OledSSD1306** funciona en una OLED I²C de 0,96″ y 128×64 (instala antes la biblioteca Adafruit SSD1306).

Pon el Monitor serie a 115200 baudios con final «Nueva línea» y escribe el nombre de una expresión, como `success`, `love` o `dizzy`.

**Ponlo en tu propio programa**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160, 1 bit por píxel
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // pasa pixels al driver de tu pantalla
  }
}

// Que tus propios eventos muevan la cara:
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

Los ojos parpadean y miran alrededor por sí solos. Tu programa solo dice lo que pasó; de la cara se encarga el motor. Con una cámara o un sensor de distancia, `eyes.lookAt(x, y)` los hace mirar hacia allí y `eyes.lookAt(0, 0)` los deja mirar alrededor otra vez. El núcleo no depende de Arduino: tu programa aporta el reloj, el búfer de píxeles y el driver de la pantalla.

## Las 41 expresiones

| Tipo | Nombres |
| --- | --- |
| Cotidianas | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| Respuesta | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| Espera | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| Voz | `listening` `speaking` |
| Personalidad | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| Nuevas en 0.2.3 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## Estado actual

Experimental. Las 62 combinaciones de placa y pantalla compilan en las comprobaciones automáticas, pero aún no se han probado todas en hardware real. Si lo pruebas en tu placa, un [informe de hardware](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml) ayuda mucho, aunque sea un «funciona».

Esta versión dibuja solo los ojos: expresiones, parpadeo, mirar alrededor, mirada, espera, dormir y despertar. La cabeza, la antena, arrastrar, apretar y seguir el ratón de la versión web no están incluidos. El simulador está en 10 idiomas y los comentarios de los ajustes exportados siguen el idioma elegido.

## Placas y pantallas compatibles

El núcleo de expresiones es una biblioteca C++11 independiente: no depende de ESP32, Arduino, el navegador ni de un controlador de pantalla concreto, y no reserva memoria dinámica. ESP32 y Raspberry Pi Pico son las primeras integraciones de referencia; otros microcontroladores pueden usarlo escribiendo su propio adaptador de pantalla.

Cada fila es un entorno de `platformio.ini`: 62 en total, y todos compilan en CI. La columna **Estado** distingue *compila* de *probado en hardware*: hoy todas las filas solo compilan y ninguna se ha probado en una placa real; pasarán a «Probado en hardware ✓» cuando lleguen informes.

**Módulos de pantalla sueltos, cableados por ti** (ESP32-S3-DevKitC-1, ver cableado abajo)

| Entorno | Pantalla | Estado |
| --- | --- | --- |
| `esp32-s3-st7789` | ST7789 1.3″ / 1.54″, 240×240 | Compila |
| `esp32-s3-st7789-240x280` / `-240x320` | ST7789V2 1.69″ 240×280 / ST7789 2.0″ 240×320 | Compila |
| `esp32-s3-st7789-240x135` / `-320x240` | ST7789 1.14″ / 2.0″, horizontal | Compila |
| `esp32-s3-st7735-128x160` / `-160x80` | ST7735 1.8″ / 0.96″ | Compila |
| `esp32-s3-gc9a01` | GC9A01 1.28″ redonda, 240×240 | Compila |
| `esp32-s3-ili9341` | ILI9341 2.4″ / 2.8″, 320×240 horizontal | Compila |
| `esp32-s3-st7796` | ST7796S 3.5″ / 4.0″, 480×320 horizontal | Compila |
| `esp32-s3-ili9488` | ILI9488 3.5″, 480×320 | Compila |
| `esp32-ssd1306` / `-128x32` | SSD1306 0.96″ 128×64 / 0.91″ 128×32, I²C, ESP32 Dev Module | Compila |
| `esp32-sh1106` | SH1106 1.3″ 128×64, I²C, ESP32 Dev Module | Compila |
| `esp32-c3-ssd1306` | SSD1306 0.96″, ESP32-C3 SuperMini (SDA GPIO8, SCL GPIO9) | Compila |
| `xiao-s3-ssd1306` | Seeed XIAO ESP32S3 + OLED de 0.96″ de la placa de expansión | Compila |

**xiaozhi AI y placas de IA chinas**

| Entorno | Placa | Estado |
| --- | --- | --- |
| `lckfb-szp-s3` | LCKFB SZPI ESP32-S3 (立创·实战派, ST7789 2.0″ 320×240) | Compila |
| `lckfb-szp-c3` | LCKFB SZPI ESP32-C3 (misma pantalla de 2.0″) | Compila |
| `atk-dnesp32s3` | ALIENTEK DNESP32S3 (正点原子) con su LCD SPI de 2.4″ (ATK-MD0240) | Compila |
| `xiaozhi-bread-oled` / `-128x32` | Protoboard de xiaozhi AI (ESP32-S3 + SSD1306, SDA GPIO41, SCL GPIO42) | Compila |
| `xingzhi-cube-154` | Xingzhi Cube 1.54″ (星智) | Compila |
| compilaciones de módulo | Protoboard de xiaozhi AI con pantalla ST7789 / GC9A01 / ILI9341: la compilación del módulo, con los pines en el archivo que exporta el simulador | Compila |

**Placas y kits con pantalla integrada** (sin cables)

| Entorno | Placa | Estado |
| --- | --- | --- |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 (GC9A01 redonda) | Compila |
| `waveshare-s3-lcd-185` | Waveshare ESP32-S3-Touch-LCD-1.85 (ST77916 360×360 redonda) | Compila |
| `waveshare-s3-lcd-169` | Waveshare ESP32-S3-Touch-LCD-1.69 (ST7789V2 240×280) | Compila |
| `waveshare-s3-lcd-2` | Waveshare ESP32-S3-Touch-LCD-2 (ST7789T3, 320×240 horizontal) | Compila |
| `waveshare-s3-lcd-147` | Waveshare ESP32-S3-LCD-1.47 (ST7789 172×320, horizontal) | Compila |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 (CO5300 redonda) | Compila |
| `jc3636w518` | Guition JC3636W518 (ST77916 1.8″ 360×360 redonda) | Compila |
| `jc3248w535` | Guition JC3248W535 (AXS15231B 3.5″ 320×480) | Compila |
| `guition-4848s040` | Guition ESP32-4848S040 (86 box, ST7701S 480×480) | Compila |
| `cyd-ili9341` | ESP32-2432S028 (CYD, ILI9341 2.8″) | Compila |
| `sunton-3248s035` | ESP32-3248S035 (ST7796 3.5″) | Compila |
| `t-display-st7789` / `t-display-s3` | LilyGO T-Display / T-Display-S3 | Compila |
| `t-display-s3-long` | LilyGO T-Display-S3-Long (AXS15231B 180×640) * | Compila |
| `t-display-s3-amoled` | LilyGO T-Display-S3 AMOLED (RM67162 240×536) * | Compila |
| `t-qt-pro` | LilyGO T-QT Pro (GC9107 0.85″) | Compila |
| `t-rgb-21` | LilyGO T-RGB 2.1″ (ST7701S 480×480 redonda) | Compila |
| `xiao-round-display` | Seeed XIAO ESP32S3 + Round Display for XIAO | Compila |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | Compila |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | M5Stack Dial / AtomS3 / CoreS3 / StickC Plus2 | Compila |
| `m5-core2` / `m5-basic` / `m5-cardputer` | M5Stack Core2 / Core Basic, Gray, Fire / Cardputer | Compila |

\* Estas dos pantallas superan los 512 píxeles de ancho que admiten los ojos, así que se dibujan a mitad de tamaño y cada punto se muestra 2 × 2; el simulador lo muestra igual.

**Robots de escritorio**

| Entorno | Placa | Estado |
| --- | --- | --- |
| `esp-sparkbot` | Espressif ESP-SparkBot (ST7789 240×240) | Compila |
| `otto-robot` / `otto-robot-camera` | Otto (xiaozhi), estándar / con cámara | Compila |
| `electron-bot` | ElectronBot (xiaozhi, GC9A01 redonda) | Compila |

**Raspberry Pi Pico / RP2040 y STM32**

| Entorno | Placa | Estado |
| --- | --- | --- |
| `pico-st7789` | Raspberry Pi Pico + ST7789 240×240 | Compila |
| `pico-lcd-13` / `pico-lcd-114` | Pico + Waveshare Pico-LCD-1.3 / Pico-LCD-1.14 (se enchufa en la Pico) | Compila |
| `pico-ssd1306` | Pico + SSD1306 0.96″ (SDA GP4, SCL GP5) | Compila |
| `rp2040-lcd-128` | Waveshare RP2040-LCD-1.28 (GC9A01 redonda) | Compila |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE + ST7789 240×240, en el conector Arduino | Compila |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE + SSD1306 | Compila |

**Hardware personalizado**: `custom-esp32s3`, `custom-esp32`, `custom-esp32c3`. Para una pantalla que no está en la lista, si su chip es ST7789, ST7735, GC9A01, ILI9341, ST7796 o ILI9488 (SPI), o SSD1306 o SH1106 (I²C), elige el chip, el controlador y los pines en *Firmware → Placa y conexiones* del simulador, exporta el archivo de configuración y compila con uno de estos tres. Cada controlador compila en CI; si tus pines y ajustes son correctos solo se sabe en el hardware real.

`examples/arduino/boards.h` tiene un pequeño adaptador de pantalla por configuración; el programa principal es común. Los pines siguen la documentación y los ejemplos de cada fabricante: los ejemplos de Waveshare, LCKFB y LilyGO, las configuraciones de placa incluidas en Arduino_GFX 1.4.9 (T-RGB, panel 86, BOX-3, JC3636W518, JC3248W535, T-Display-S3-Long y AMOLED, T-QT Pro, ESP32-3248S035), la página de ESPHome (AMOLED 1.75) y los archivos de placa del firmware abierto xiaozhi-esp32 (LCKFB SZPI, ALIENTEK, la protoboard de xiaozhi, Xingzhi Cube, Otto, ElectronBot, ESP-SparkBot). La placa redonda Waveshare de 1.85″ viene con dos versiones de panel; como el ejemplo de Waveshare, el firmware lee el ID del panel y elige la secuencia de arranque. Para revisar en hardware real: hay varias versiones de ST7735 (prueba `INITR_GREENTAB` si la imagen sale desplazada); el CO5300 puede necesitar un pequeño desplazamiento de columna; las revisiones del T-RGB difieren en la secuencia del ST7701. Los ojos son blancos sobre negro, así que un orden rojo/azul invertido no se nota. Si lo pruebas en hardware real, abre un issue *Hardware report* y el simulador lo marcará como verificado por la comunidad.
**Esta versión aún no se ha probado en hardware real. Que compile y pase las pruebas en el ordenador no confirma el cableado, la tasa de fotogramas real ni el aspecto en el dispositivo.** La versión web y la embebida comparten nombres de expresiones y diseño, pero tienen renderizadores distintos; la embebida muestrea la geometría original cada 20 ms e interpola, conservando el movimiento y el ritmo de los ojos. No dibuja la cabeza, la antena ni el recorte por el contorno de la cabeza, y a baja resolución los bordes se ven pixelados.

## Míralo primero en el ordenador, sin hardware

Abre el [simulador en línea](https://boopface.com/hardware/?lang=es) en el navegador. No necesita placa, Python, Node.js ni compilador.

Es **el mismo código C++ embebido compilado a WebAssembly**, no la demo web ni otra animación en JavaScript. Ofrece 41 acciones (las 18 de la 0.1, más 13 que la 0.2 trae de la web 0.9, como reverencia, observar, pensar, guiño, presumido, mareo y rebote, y escuchar y hablar del kit de voz, y las 8 de la 0.2.3, como volar, estornudar y ritmo), ciclo automático, pausa y avance por fotogramas, dirección de la mirada, 58 pantallas predefinidas en cinco grupos (redondas, cuadradas, alargadas, kits de desarrollo y OLED) y resoluciones personalizadas de 16 a 512 por eje. Los ojos son redondeados por defecto; `setRoundEyes(false)` recupera los cortes rectos. Se puede ajustar mostrar entero o recortar para llenar, zoom, desplazamientos y recorte circular. La salida del navegador no sustituye las pruebas de cableado, controlador, frecuencia de refresco ni rendimiento en hardware real.

## Ajusta en el simulador y pásalo a la placa

Deja los ojos a tu gusto en el simulador y compila el firmware con esos mismos ajustes, sin tocar código. Esta ruta necesita la **carpeta completa del proyecto** (la que contiene `embedded/`): en la [página de GitHub](https://github.com/CX-ArtLab/boopface) elige *Code → Download ZIP* o usa `git clone`. El ZIP de la biblioteca de Arduino solo trae los ejemplos `.ino`, no estos archivos.

1. Abre el simulador y elige tu pantalla. En la pestaña **Firmware**, *Placa y conexiones* te deja elegir la placa y muestra su tabla de cableado. Si tu pantalla no está en la lista, elige *Personalizada* e indica allí el controlador y los pines.
2. Ajusta el diseño, los colores, la tasa de fotogramas, el parpadeo y las transiciones; si la pantalla está montada girada, gírala 90°.
3. De vuelta en la pestaña **Firmware**, en la página de `eyes_settings.h`, pulsa **Descargar archivo de ajustes** (o **Copiar** y guarda el texto como `eyes_settings.h`).
4. Coloca el archivo en `embedded/examples/arduino/` de la carpeta del proyecto, junto a `main.cpp`.
5. Instala [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html), abre una terminal en la carpeta superior del proyecto (la que contiene `embedded`) y ejecuta el comando de compilación que muestra la página, por ejemplo `pio run -d embedded -e esp32-s3-st7789 -t upload`.

**Arduino IDE**: instala la biblioteca desde el ZIP (*Programa → Incluir biblioteca → Añadir biblioteca .ZIP*) y abre *Archivo → Ejemplos → BoopFace Embedded* (SerialEyes, OledSSD1306). Esos dos ejemplos no leen `eyes_settings.h`; para usar los ajustes del simulador, sigue los pasos de arriba.

| Ajuste en `eyes_settings.h` | Control del simulador |
| --- | --- |
| `EYES_MAX_FPS`, `EYES_AUTO_BLINK`, `EYES_IDLE_GAZE`, `EYES_TRANSITION_MS` | Límite de fotogramas, parpadeo, mirar alrededor, transiciones |
| `EYES_FIT_COVER`, `EYES_ZOOM`, `EYES_OFFSET_X`, `EYES_OFFSET_Y` | Diseño: encajar o llenar, tamaño, posición |
| `EYES_INK_RGB`, `EYES_BACKGROUND_RGB` | Colores de ojos y fondo, o una paleta (solo pantallas a color) |
| `EYES_TURN` | Girar la pantalla 90°; si los ojos salen al revés, cambia `3` por `1` |
| `EYES_FULL_PANEL` | En la pantalla cuadrada de referencia de 1,3″, usar todo el panel en lugar de la franja de 240×160 |
| `EYES_PIN_SCK`, `EYES_PIN_SDA` y demás `EYES_PIN_*` | Los pines de la placa elegida (como la protoboard de xiaozhi) o de tu hardware personalizado |
| `EYES_CUSTOM_DRIVER`, `EYES_PANEL_W`, `EYES_PANEL_H`, `EYES_ROTATION` | Hardware personalizado: controlador, tamaño y orientación |

Sin el archivo el firmware usa sus valores por defecto, y git lo ignora. Seguir con la mirada necesita una cámara o un sensor de distancia en la placa, así que no forma parte de la exportación: el `GazeTracker` de la biblioteca (`lib/BoopFace/src/BoopFaceGaze.h`) recibe la posición que informe tu sensor.

## Cableado

Son números GPIO, no la posición física en el conector. Usa un módulo de pantalla compatible con 3,3 V en lógica y alimentación, con CS/DC/RST accesibles; las placas con pantalla integrada necesitan su propia configuración según su esquema.

| Pin ST7789 | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13 (PA5) |
| MOSI / SDA | GPIO11 | GP19 | D11 (PA7) |
| CS | GPIO10 | GP17 | D10 (PB6) |
| DC | GPIO9 | GP20 | D9 (PC7) |
| RST / RES | GPIO8 | GP21 | D8 (PA9) |
| VCC | 3,3 V | 3,3 V | 3V3 |
| GND | GND | GND | GND |

MISO no se conecta. Cablea la retroiluminación según la documentación del módulo; el ejemplo no controla ese pin.

La versión en protoboard de xiaozhi AI (bread-compact-wifi-lcd en xiaozhi-esp32) conecta la pantalla a color así: SCK → GPIO21, MOSI → GPIO47, CS → GPIO41, DC → GPIO40, RST → GPIO45, retroiluminación → GPIO42. Elige tu pantalla en el simulador y la placa *Protoboard xiaozhi*: el archivo que descargas lleva estos pines; el comando de compilación es el mismo que para el módulo.

Ejemplo OLED con ESP32: SDA → GPIO21, SCL → GPIO22, VCC → 3,3 V del módulo compatible, GND → GND; cambia `0x3C` si el módulo usa otra dirección.

OLED con STM32 Black Pill: SDA → PB7, SCL → PB6. Sube el firmware por USB en modo DFU (mantén BOOT0 y pulsa NRST una vez); los comandos serie van por el mismo cable USB. La NUCLEO sube y se comunica por el puerto USB de su ST-LINK.

## Compilar y usar

Instala PlatformIO y, desde la raíz del proyecto, ejecuta el comando correspondiente:

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

Para compilar con los ajustes del simulador, consulta [Ajusta en el simulador y pásalo a la placa](#ajusta-en-el-simulador-y-pásalo-a-la-placa).

Todas las placas comparten la misma biblioteca de expresiones; solo cambia el pequeño bloque del controlador de pantalla. Si quieres un proyecto más limpio, conserva solo la sección `[env:...]` de tu placa en `platformio.ini` y su bloque en `examples/arduino/boards.h`, y borra el resto.

Sube solo el entorno que coincide con tu placa y tu cableado. Por ejemplo:

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

Por el puerto serie envía el nombre de la acción en inglés, terminado en salto de línea:

- `love`: corazones.
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`: espera continua (giro, vuelta, ola, flor, cruz, círculo y cuadrado) hasta que otra acción la sustituya.
- `listening` / `speaking`: escuchar y hablar del kit de voz, hasta la siguiente acción; desde el programa puedes pasar el volumen con `setVoiceLevel()`.
- `success` / `failure`: tarea completada o fallida.
- `wary` / `inspect` / `angry` / `refuse`: recelo, inspección, enfado, rechazo.
- `sleep` / `wake`: dormir, despertar.
- `gaze -0.5 0.2`: el programa fija la dirección de la mirada, con coordenadas en `[-1,1]`. El alcance lo define `EyesConfig::gazeRange` (o `setGazeRange()` en ejecución): `Small` es el 8 × 6 original, `Medium` (por defecto) 20 × 18, hasta el borde del área de la cara, y `Large` 30 × 21, algo más allá. Cerca del borde los ojos se estrechan y se recogen hacia dentro con la fórmula de la versión web, como si giraran; con la mirada centrada, los tres niveles se ven igual.
- `look off` / `look on`: en reposo los ojos miran alrededor de vez en cuando (activado por defecto; `EyesConfig::idleGaze` o `setIdleGaze()` en tiempo de ejecución). `look off` los deja mirando al frente. Un `gaze` distinto del centro toma el control y se mantiene; `gaze 0 0` les devuelve el mirar alrededor.
- `demo`: reproduce todas las acciones en ciclo; una acción manual válida lo detiene.
- `reset`: vuelve al reposo.
- `help`: lista los comandos.

También están `idle`, `bored`, `input`, `affirm`, `surprise`, `random` y, desde la 0.2, `observe`, `think`, `ponder`, `bow`, `shake`, `wink`, `smug`, `bounce`, `smug-bounce` y `dizzy`. Los nombres antiguos de la 0.5 (`send`, `warning`, `blocked`, `error`, etc.) funcionan hasta la 1.0; la tabla de equivalencias está en la documentación en inglés.

Nuevas en 0.2.3: `fly-left`, `fly-right`, `fly-up`, `fly-down`, `sneeze`, `puppy-eyes`, `doze`, `beat`, las mismas expresiones nuevas de la web 0.10.

## Integrarlo en tu dispositivo

La biblioteca está en `embedded/lib/BoopFace`. En Arduino, copia esa carpeta a tu carpeta `libraries`, o descarga `BoopFace-Embedded-0.2.3.zip` desde la [página de la versión embebida](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) e instálalo con *Programa → Incluir biblioteca → Añadir biblioteca .ZIP*. También está en el Gestor de bibliotecas de Arduino: busca **BoopFace Embedded**. En otras plataformas C++11, compila la carpeta `src` completa.

[PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) ya incluye `cxlab/BoopFace`; añádelo a tu entorno en `platformio.ini`:

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

La biblioteca trae dos ejemplos para el Arduino IDE, en *Archivo → Ejemplos → BoopFace Embedded*: **SerialEyes** dibuja los ojos con caracteres en el monitor serie y no necesita pantalla; **OledSSD1306** funciona en una OLED I²C de 0,96″ 128×64 (instala antes la biblioteca Adafruit SSD1306). En ambos se escribe el nombre de la acción en el monitor serie. CI los compila para ESP32 y RP2040.

El núcleo de dibujo no necesita las bibliotecas de Adafruit; solo los controladores de pantalla del ejemplo las usan.

Tu programa aporta un tiempo en milisegundos que siempre avanza, llama a `eyes.update(nowMs)` y entrega el nuevo mapa de bits al controlador de pantalla. Admite el desbordamiento del contador de 58 bits; no mezcles relojes ni manejes la misma instancia desde varias tareas sin protección.

El lienzo de ojos de 240×160 ocupa 4.800 bytes, y el ejemplo TFT necesita 480 bytes más para la fila de conversión de color; el lienzo de 128×64 ocupa 1.024 bytes, y el controlador OLED tiene además su propio búfer. Estas cifras no incluyen el sistema, los controladores ni otras instancias. Las tablas de geometría de solo lectura de las acciones originales ocupan unos 80 KB de flash, sin memoria dinámica. El ejemplo limita a 25 FPS; la tasa real hay que medirla.

La salida es un mapa de bits de 1 bit por filas, con el bit más significativo primero en cada byte, y cada fila redondeada a bytes completos. No es el formato de páginas nativo de la SSD1306; el ejemplo lo convierte con `drawBitmap()` del controlador. El color lo asigna el programa anfitrión, así que sirve para OLED monocromas y para cambiar el color de los ojos en pantallas a color.

Mientras funciona, `setTiming(maxFps, autoBlink, transitionMs)` cambia la tasa de fotogramas, el parpadeo automático y el tiempo de transición sin reiniciar la acción actual; acepta los mismos rangos que `begin()`. `stopWaiting(nowMs)` solo termina la espera y no toca otras acciones; una acción nueva sustituye directamente a la anterior. La API completa está en la [guía en inglés](README.md#actions-and-lifecycle).

Para comprobar el núcleo en el ordenador: `bash embedded/tools/test-native.sh` (con los sanitizadores de direcciones y de comportamiento indefinido de GCC/Clang). Además, la CI compila las 62 configuraciones de referencia; solo compila, no es una prueba en hardware real.

**Un mismo producto en distintas plataformas: las expresiones son del proyecto, y ESP32 es solo una de sus puertas.**
