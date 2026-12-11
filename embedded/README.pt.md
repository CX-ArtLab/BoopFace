# BoopFace Embedded

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Deutsch](README.de.md)

[English · referência completa da API](README.md) · [Voltar ao projeto principal](../docs/README.pt.md)

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: as mesmas expressões de olhos em telas de ESP32, STM32 e Raspberry Pi Pico">
</p>

**Olhos de robô expressivos para telas pequenas.** 41 expressões com transições suaves; ociosos, eles piscam e olham em volta sozinhos. Para ESP32, ESP32-S3, STM32 e Raspberry Pi Pico, em telas redondas, quadradas e alongadas, AMOLED e OLED monocromáticas. Código aberto MIT, grátis também para uso comercial.

**Veja antes de ligar qualquer fio: [simulador online](https://boopface.com/hardware/?lang=pt).** No navegador roda este mesmo motor C++, em 32 telas, sem placa.

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="Simulador embarcado: olhos na tela de uma placa, botões de expressão e lista de telas" width="100%">

## Começo rápido

**Instalar** (escolha um jeito)

- **Arduino IDE**: abra o Gerenciador de bibliotecas e procure **BoopFace Embedded**.
- **PlatformIO**: adicione `lib_deps = cxlab/BoopFace@^0.2.3` em `platformio.ini`.
- **ZIP**: baixe na [página da versão](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) e instale com *Sketch → Incluir biblioteca → Adicionar biblioteca .ZIP*.

**Teste em um minuto**: abra *Arquivo → Exemplos → BoopFace Embedded*.

- **SerialEyes** não precisa de tela: desenha os olhos em texto no Monitor serial.
- **OledSSD1306** roda num OLED I²C de 0,96″ e 128×64 (instale antes a biblioteca Adafruit SSD1306).

Deixe o Monitor serial em 115200 baud com final «Nova linha» e digite o nome de uma expressão, como `success`, `love` ou `dizzy`.

**No seu próprio programa**

```cpp
#include <BoopFace.h>

boopface::Eyes eyes;
uint8_t pixels[4800];          // 240 × 160, 1 bit por pixel
boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }

void loop() {
  if (eyes.update(millis())) {
    // passe pixels para o driver da sua tela
  }
}

// Seus próprios eventos movem o rosto:
void onTaskDone(bool ok) { eyes.play(ok ? "success" : "failure", millis()); }
```

Os olhos piscam e olham em volta sozinhos. Seu programa só diz o que aconteceu; do rosto cuida o motor. Com uma câmera ou um sensor de distância, `eyes.lookAt(x, y)` faz os olhos olharem para lá e `eyes.lookAt(0, 0)` os deixa olhar em volta de novo. O núcleo não depende do Arduino: seu programa fornece o relógio, o buffer de pixels e o driver da tela.

## As 41 expressões

| Tipo | Nomes |
| --- | --- |
| Dia a dia | `idle` `bored` `sleep` `wake` `observe` `think` `ponder` |
| Resposta | `affirm` `success` `failure` `wary` `inspect` `refuse` `shake` `angry` `surprise` |
| Espera | `waiting-spin` `waiting-wrap` `waiting-wave` `waiting-bloom` `waiting-cross` `shape-wait` `input` |
| Voz | `listening` `speaking` |
| Personalidade | `love` `wink` `smug` `smug-bounce` `bounce` `bow` `dizzy` `random` |
| Novas na 0.2.3 | `fly-left` `fly-right` `fly-up` `fly-down` `sneeze` `puppy-eyes` `doze` `beat` |

## Situação atual

Experimental. As 28 combinações de placa e tela compilam nas verificações automáticas, mas nem todas foram testadas em hardware real. Se você rodar na sua placa, um [relatório de hardware](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml) ajuda muito, mesmo que seja só «funciona».

Esta versão desenha só os olhos: expressões, piscar, olhar em volta, direção do olhar, espera, dormir e acordar. A cabeça, a antena, arrastar, apertar e seguir o mouse da versão web não estão incluídos. O simulador está em 10 idiomas e os comentários das configurações exportadas seguem o idioma escolhido.

## Placas e telas compatíveis

O núcleo das expressões é uma biblioteca C++11 independente: não depende de ESP32, Arduino, navegador nem de um driver de tela específico, e não aloca memória dinâmica. ESP32 e Raspberry Pi Pico são as primeiras integrações de referência; outros microcontroladores podem usá-lo com o seu próprio adaptador de tela.

| Ambiente de build | Placa | Tela |
| --- | --- | --- |
| `esp32-s3-st7789` | ESP32-S3-DevKitC-1 | ST7789, 240×240, SPI |
| `pico-st7789` | Raspberry Pi Pico / RP2040 | ST7789, 240×240, SPI |
| `esp32-ssd1306` | ESP32 Dev Module | SSD1306, 128×64, I²C, endereço `0x3C` |
| `esp32-ssd1306-128x32` | ESP32 Dev Module | SSD1306, 128×32, I²C, endereço `0x3C` |
| `esp32-sh1106` | ESP32 Dev Module | SH1106, 128×64, I²C, endereço `0x3C` |
| `esp32-s3-gc9a01` | ESP32-S3-DevKitC-1 | GC9A01 redonda, 240×240, SPI (mesma ligação que `esp32-s3-st7789`) |
| `esp32-s3-st7789-240x280` | ESP32-S3-DevKitC-1 | ST7789 1,69″, 240×280, SPI (mesma ligação) |
| `esp32-s3-st7789-240x320` | ESP32-S3-DevKitC-1 | ST7789 2,0″, 240×320, SPI (mesma ligação) |
| `waveshare-s3-round-128` | Waveshare ESP32-S3-Touch-LCD-1.28 | GC9A01 redonda integrada, sem fios |
| `cyd-ili9341` | ESP32-2432S028 (CYD) | ILI9341 integrada, sem fios |
| `t-display-st7789` | LilyGO T-Display | ST7789 1,14″ integrada, paisagem |
| `t-display-s3` | LilyGO T-Display-S3 | ST7789 1,9″ integrada, paralelo de 8 bits, paisagem |
| `m5-dial` / `m5-atoms3` / `m5-cores3` / `m5-stickc-plus2` | O modelo M5Stack correspondente | Tela integrada, detectada pelo M5Unified |
| `esp32-s3-st7789-240x135` / `-320x240` | ESP32-S3-DevKitC-1 | ST7789 1,14″ / 2,0″ paisagem (mesma ligação) |
| `esp32-s3-st7735-128x160` / `-160x80` | ESP32-S3-DevKitC-1 | ST7735 1,8″ / 0,96″ (mesma ligação) |
| `esp32-s3-ili9488` | ESP32-S3-DevKitC-1 | ILI9488 3,5″, 480×320 (mesma ligação) |
| `xiao-round-display` | Seeed XIAO ESP32S3 + tela redonda | É só encaixar, sem fios |
| `esp32-s3-box-3` | Espressif ESP32-S3-BOX-3 | Tela integrada |
| `waveshare-amoled-175` | Waveshare ESP32-S3-Touch-AMOLED-1.75 | AMOLED redonda integrada |
| `t-rgb-21` | LilyGO T-RGB 2,1″ | Tela RGB redonda integrada |
| `guition-4848s040` | Guition ESP32-4848S040 (painel 86) | Tela RGB quadrada integrada |
| `nucleo-f411re-st7789` | ST NUCLEO-F411RE (STM32F411) | ST7789, 240×240, SPI, no conector Arduino |
| `blackpill-f411-ssd1306` | WeAct Black Pill STM32F411CE | SSD1306, 128×64, I²C, endereço `0x3C` |

O driver de tela de cada configuração é um pequeno bloco em `examples/arduino/boards.h`; o programa principal é comum. Os pinos seguem a documentação dos fabricantes; T-RGB, o painel 86 e o BOX-3 usam as configurações de placa que vêm com o Arduino_GFX, e os pinos da AMOLED vêm da página do dispositivo no ESPHome. Para conferir no hardware real: a ST7735 tem várias variantes (se a imagem ficar deslocada, tente `INITR_GREENTAB`); a AMOLED pode precisar de um pequeno deslocamento de coluna; as revisões da T-RGB diferem na sequência de inicialização. Os olhos são brancos no preto, então a ordem vermelho/azul não aparece. Todas as configurações compilam no CI, mas ainda não foram testadas em hardware real; se você rodar uma num dispositivo, abra um issue de *Relato de hardware* e o simulador vai marcá-la como verificada pela comunidade.

**Esta versão ainda não foi testada em hardware real. Compilar e passar nos testes no computador não confirma a ligação, a taxa de quadros real nem a aparência no dispositivo.** A versão web e a embarcada compartilham os nomes das expressões e o design, mas têm renderizadores diferentes: a embarcada amostra a geometria original a cada 20 ms e interpola, mantendo o movimento e o ritmo dos olhos. A cabeça, a antena e o recorte pelo contorno da cabeça não são desenhados, e em baixa resolução as bordas ficam pixeladas.

## Veja primeiro no computador, sem hardware

Abra o [simulador online](https://boopface.com/hardware/?lang=pt) no navegador. Não precisa de placa, Python, Node.js nem compilador.

É **o mesmo código C++ embarcado compilado para WebAssembly**, não a demo web nem outra animação em JavaScript. Oferece 41 ações (as 18 da 0.1, mais 13 que a 0.2 traz da web 0.9, como reverência, observar, pensar, piscadela, convencido, tontura e quicar, além de ouvir e falar do kit de voz, e as 8 da 0.2.3, como voar, espirrar e ritmo), ciclo automático, pausa e avanço quadro a quadro, direção do olhar, 32 telas predefinidas em cinco grupos (redondas, quadradas, em barra, kits de desenvolvimento e OLED) e resoluções personalizadas de 16 a 512 por eixo. Os olhos são arredondados por padrão; `setRoundEyes(false)` volta aos cortes retos. Dá para escolher mostrar inteiro ou recortar para preencher, zoom, deslocamentos e recorte circular. A saída do navegador não substitui testes de ligação, driver, taxa de atualização e desempenho no hardware real.

## Ajuste no simulador e leve para a placa

Deixe os olhos do seu jeito no simulador e compile o firmware com essas mesmas configurações, sem mexer no código. Este caminho precisa da **pasta completa do projeto** (a que contém `embedded/`): na [página do GitHub](https://github.com/CX-ArtLab/boopface) escolha *Code → Download ZIP* ou use `git clone`. O ZIP da biblioteca do Arduino traz só os exemplos `.ino`.

1. Abra o simulador e escolha a sua tela. Na aba **Firmware**, *Modelo e conexões* mostra a placa e a sua tabela de ligação.
2. Ajuste o layout, as cores, a taxa de quadros, o piscar e as transições; se a tela estiver montada girada, gire-a 90°.
3. De volta à aba **Firmware**, na página `eyes_settings.h`, clique em **Baixar arquivo** (ou em **Copiar** e salve o texto como `eyes_settings.h`).
4. Coloque o arquivo em `embedded/examples/arduino/` da pasta do projeto, ao lado de `main.cpp`.
5. Instale o [PlatformIO](https://docs.platformio.org/en/latest/core/installation/index.html), abra um terminal na pasta mais acima do projeto (a que contém `embedded`) e execute o comando de compilação mostrado na página, por exemplo `pio run -d embedded -e esp32-s3-st7789 -t upload`.

**Arduino IDE**: instale a biblioteca pelo ZIP (*Sketch → Incluir biblioteca → Adicionar biblioteca .ZIP*) e abra *Arquivo → Exemplos → BoopFace Embedded* (SerialEyes, OledSSD1306). Esses dois exemplos não leem `eyes_settings.h`; para usar as configurações do simulador, siga os passos acima.

| Configuração em `eyes_settings.h` | Controle do simulador |
| --- | --- |
| `EYES_MAX_FPS`, `EYES_AUTO_BLINK`, `EYES_IDLE_GAZE`, `EYES_TRANSITION_MS` | Limite de quadros, piscar, olhar em volta, transições |
| `EYES_FIT_COVER`, `EYES_ZOOM`, `EYES_OFFSET_X`, `EYES_OFFSET_Y` | Layout: encaixar ou preencher, tamanho, posição |
| `EYES_INK_RGB`, `EYES_BACKGROUND_RGB` | Cores dos olhos e do fundo, ou uma paleta (só telas coloridas) |
| `EYES_TURN` | Girar a tela 90°; se os olhos ficarem de cabeça para baixo, troque `3` por `1` |
| `EYES_FULL_PANEL` | Na tela quadrada de referência de 1,3″, usar o painel inteiro em vez da faixa de 240×160 |

Sem o arquivo, o firmware usa os valores padrão, e o git o ignora. Seguir com o olhar precisa de uma câmera ou sensor de distância na placa, por isso não entra na exportação: o `GazeTracker` da biblioteca (`lib/BoopFace/src/BoopFaceGaze.h`) recebe a posição que o seu sensor informar.

## Ligação

São números de GPIO, não a posição física no conector. Use um módulo de tela compatível com 3,3 V na lógica e na alimentação, com CS/DC/RST acessíveis; placas com tela integrada precisam de configuração própria conforme o esquema.

| Pino ST7789 | ESP32-S3 | Pico | NUCLEO-F411RE |
| --- | --- | --- | --- |
| SCK / SCL | GPIO12 | GP18 | D13 (PA5) |
| MOSI / SDA | GPIO11 | GP19 | D11 (PA7) |
| CS | GPIO10 | GP17 | D10 (PB6) |
| DC | GPIO9 | GP20 | D9 (PC7) |
| RST / RES | GPIO8 | GP21 | D8 (PA9) |
| VCC | 3,3 V | 3,3 V | 3V3 |
| GND | GND | GND | GND |

MISO não é ligado. Ligue a luz de fundo conforme a documentação do módulo; o exemplo não controla esse pino.

Exemplo OLED com ESP32: SDA → GPIO21, SCL → GPIO22, VCC → 3,3 V do módulo compatível, GND → GND; troque `0x3C` se o módulo usar outro endereço.

OLED com STM32 Black Pill: SDA → PB7, SCL → PB6. Envie o firmware por USB em modo DFU (segure BOOT0 e aperte NRST uma vez); os comandos seriais vão pelo mesmo cabo USB. A NUCLEO grava e se comunica pela porta USB do seu ST-LINK.

## Compilar e usar

Instale o PlatformIO e, na raiz do projeto, rode o comando correspondente:

```sh
pio run -d embedded -e esp32-s3-st7789
pio run -d embedded -e pico-st7789
pio run -d embedded -e esp32-ssd1306
```

Para compilar com as configurações do simulador, veja [Ajuste no simulador e leve para a placa](#ajuste-no-simulador-e-leve-para-a-placa).

Todas as placas usam a mesma biblioteca de expressões; só muda o pequeno bloco do driver de tela. Para um projeto mais limpo, mantenha só a seção `[env:...]` da sua placa em `platformio.ini` e o bloco dela em `examples/arduino/boards.h`, e apague o resto.

Envie só o ambiente que corresponde à sua placa e à sua ligação. Por exemplo:

```sh
pio run -d embedded -e esp32-s3-st7789 -t upload
pio device monitor -b 115200
```

Pela serial, envie o nome da ação em inglês, terminado com quebra de linha:

- `love`: corações.
- `waiting-spin` / `waiting-wrap` / `waiting-wave` / `waiting-bloom` / `waiting-cross` / `shape-wait`: espera contínua (giro, volta, onda, flor, cruz, círculo e quadrado) até outra ação substituí-la.
- `listening` / `speaking`: ouvir e falar do kit de voz, até a próxima ação; o programa pode passar o volume com `setVoiceLevel()`.
- `success` / `failure`: tarefa concluída ou com falha.
- `wary` / `inspect` / `angry` / `refuse`: desconfiança, inspeção, raiva, recusa.
- `sleep` / `wake`: dormir, acordar.
- `gaze -0.5 0.2`: o programa define a direção do olhar, com coordenadas em `[-1,1]`. O alcance vem de `EyesConfig::gazeRange` (ou `setGazeRange()` em execução): `Small` é o 8 × 6 original, `Medium` (padrão) 20 × 18, até a borda da área do rosto, e `Large` 30 × 21, um pouco além. Perto da borda os olhos afinam e se recolhem para dentro com a fórmula da versão web, como se a cabeça virasse; com o olhar no centro, os três níveis ficam iguais.
- `look off` / `look on`: ociosos, os olhos olham em volta de vez em quando (ligado por padrão; `EyesConfig::idleGaze` ou `setIdleGaze()` em execução). `look off` os mantém olhando para a frente. Um `gaze` fora do centro assume o controle e o mantém; `gaze 0 0` devolve o olhar em volta.
- `demo`: toca todas as ações em ciclo; uma ação manual válida interrompe o ciclo.
- `reset`: volta ao repouso.
- `help`: lista os comandos.

Também há `idle`, `bored`, `input`, `affirm`, `surprise`, `random` e, desde a 0.2, `observe`, `think`, `ponder`, `bow`, `shake`, `wink`, `smug`, `bounce`, `smug-bounce` e `dizzy`. Os nomes antigos da 0.5 (`send`, `warning`, `blocked`, `error` etc.) funcionam até a 1.0; a tabela de equivalência está na documentação em inglês.

Novas na 0.2.3: `fly-left`, `fly-right`, `fly-up`, `fly-down`, `sneeze`, `puppy-eyes`, `doze`, `beat`, as mesmas expressões novas da web 0.10.

## Integrar no seu dispositivo

A biblioteca fica em `embedded/lib/BoopFace`. No Arduino, copie essa pasta para a sua pasta `libraries`, ou baixe `BoopFace-Embedded-0.2.3.zip` na [página da versão embarcada](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) e instale com *Sketch → Incluir biblioteca → Adicionar biblioteca .ZIP*. Ela também está no Gerenciador de bibliotecas do Arduino: procure **BoopFace Embedded**. Em outras plataformas C++11, compile a pasta `src` inteira.

O [PlatformIO](https://registry.platformio.org/libraries/cxlab/BoopFace) já inclui `cxlab/BoopFace`; adicione ao seu ambiente em `platformio.ini`:

```ini
lib_deps = cxlab/BoopFace@^0.2.3
```

A biblioteca traz dois exemplos para o Arduino IDE, em *Arquivo → Exemplos → BoopFace Embedded*: **SerialEyes** desenha os olhos com caracteres no monitor serial e não precisa de tela; **OledSSD1306** roda num OLED I²C de 0,96″ 128×64 (instale antes a biblioteca Adafruit SSD1306). Nos dois, digita-se o nome da ação no monitor serial. O CI os compila para ESP32 e RP2040.

O núcleo de desenho não precisa das bibliotecas da Adafruit; só os drivers de tela do exemplo as usam.

O seu programa fornece um tempo em milissegundos que sempre avança, chama `eyes.update(nowMs)` e entrega o novo bitmap ao driver da tela. O estouro do contador de 32 bits é suportado; não misture relógios nem use a mesma instância a partir de várias tarefas sem proteção.

A tela dos olhos de 240×160 ocupa 4.800 bytes, e o exemplo TFT precisa de mais 480 bytes para a linha de conversão de cor; a de 128×64 ocupa 1.024 bytes, e o driver OLED tem ainda o seu próprio buffer. Esses números não incluem o sistema, os drivers nem outras instâncias. As tabelas de geometria somente leitura das ações originais ocupam cerca de 80 KB de flash, sem memória dinâmica. O exemplo limita a 25 FPS; a taxa real precisa ser medida.

A saída é um bitmap de 1 bit por linhas, com o bit mais significativo primeiro em cada byte, e cada linha arredondada para bytes inteiros. Não é o formato nativo em páginas do SSD1306; o exemplo converte com o `drawBitmap()` do driver. A cor é definida pelo programa hospedeiro, então serve para OLEDs monocromáticos e para trocar a cor dos olhos em telas coloridas.

Durante a execução, `setTiming(maxFps, autoBlink, transitionMs)` muda a taxa de quadros, a piscada automática e o tempo de transição sem reiniciar a ação atual; aceita os mesmos intervalos que `begin()`. `stopWaiting(nowMs)` só encerra a espera e não mexe em outras ações; uma ação nova substitui diretamente a anterior. A API completa está no [guia em inglês](README.md#actions-and-lifecycle).

Para verificar o núcleo no computador: `bash embedded/tools/test-native.sh` (com os sanitizadores de endereço e de comportamento indefinido do GCC/Clang). Além disso, a CI compila as 28 configurações de referência; só compila, não é um teste em hardware real.

**Um mesmo produto em várias plataformas: as expressões pertencem ao projeto, e o ESP32 é só uma das portas de entrada.**
