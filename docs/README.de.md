# BoopFace

<p align="center">
  <img src="../assets/readme/boopface-header.jpg" alt="BoopFace: eine leichte, ausdrucksstarke Roboter-Avatar-Komponente für KI-Bots, Agenten und interaktive Apps">
</p>

**Offizielle Website: [boopface.com](https://boopface.com/)** · **Online-Demo: [BoopFace Studio](https://boopface.com/demo/?lang=de)**

[English](https://github.com/CX-ArtLab/boopface/blob/main/README.md) | [简体中文](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.zh-CN.md) | [Español](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.es.md) | [Русский](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.ru.md) | [Français](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.fr.md) | [Português](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.pt.md) | [Deutsch](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.de.md) | [日本語](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.ja.md) | [한국어](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.ko.md) | [繁體中文](https://github.com/CX-ArtLab/boopface/blob/main/docs/README.zh-TW.md)

![Version](https://img.shields.io/badge/version-v0.10.3-111111?style=flat-square) [![License](https://img.shields.io/badge/license-MIT-0A7EA4?style=flat-square)](../LICENSE) [![CI](https://github.com/CX-ArtLab/boopface/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/CX-ArtLab/boopface/actions/workflows/validate.yml) [![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/P0E625WIOI)

![Vanilla JavaScript](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000) ![Web Component](https://img.shields.io/badge/Web-Native%20Component-5A67D8?style=flat-square) ![SVG](https://img.shields.io/badge/Rendering-SVG-FFB13B?style=flat-square&logo=svg&logoColor=000) ![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-2EA44F?style=flat-square) ![Embedded](https://img.shields.io/badge/Embedded-ESP32%20%7C%20STM32%20%7C%20Pico-E7352C?style=flat-square&logo=espressif&logoColor=white)

BoopFace ist eine leichte, ausdrucksstarke Roboter-Avatar-Komponente für KI-Bots, Agenten und interaktive Apps. Jeder Zustand eines Agenten lässt sich mit einem Gesichtsausdruck zeigen.

Sie dient als Gesicht und Statusanzeige für KI-Assistenten und Agenten: Chat-Assistenten, Coding-Agenten und alle Arten persönlicher Agenten. Sie passt auch zu Desktop-Begleitern, virtuellen Haustieren, digitalen Maskottchen und Chatbot-Avataren.

Eine native Web Component aus SVG und reinem JavaScript, ohne Laufzeitabhängigkeiten, MIT-lizenziert. Flach anzeigen oder auf einen 3D-Kopf umschalten, der sich wirklich dreht; 22 Kopfformen und 268 Skins.

https://github.com/user-attachments/assets/dd9f7de4-da39-46db-9d36-009aafd7eb8c

<p align="center">
  <a href="#schnellstart">Schnellstart</a> · <a href="#ausdrücke">Ausdrücke</a> · <a href="#einstellungen">Einstellungen</a> · <a href="#3d-kopf-und-augen">3D-Kopf und Augen</a> · <a href="#kopfformen">Kopfformen</a> · <a href="#skins">Skins</a> · <a href="#ki-anbinden">KI anbinden</a> · <a href="#sprachgespräche">Sprachgespräche</a> · <a href="#react-und-vue">React und Vue</a> · <a href="#boopface-embedded">Embedded</a>
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Online ausprobieren

<h3 align="center">Offizielle Website</h3>

<p align="center">
  <a href="https://boopface.com/"><b>boopface.com</b></a>
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

<h3 align="center">BoopFace Studio Online-Demo</h3>

<p align="center">
  <a href="https://boopface.com/demo/?lang=de"><b>Studio öffnen</b></a> · <a href="https://boopface.com/demo/?lang=de#skins">Skin wählen</a> · <a href="https://boopface.com/demo/?lang=de#agent">KI-Anbindung ausprobieren</a>
</p>

<p align="center">
  <img src="../assets/demo/boopface-demo.gif" alt="BoopFace-Interaktionsdemo" width="560">
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

<h3 align="center">BoopFace Embedded Simulator</h3>

<p align="center">
  <a href="https://boopface.com/hardware/?lang=de"><b>Embedded-Simulator öffnen</b></a> (58 Board-Bildschirm-Vorlagen)
</p>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Neu in 0.10

- Neue Funktion: 19 neue Kopfformen für noch mehr Einsatzzwecke. [Details](#kopfformen)
- Neue Ausdrücke: 8 neue Ausdrücke. [Details](#ausdrücke)
- Neue Skins: 80 neue Skins, insgesamt 268. [Details](#skins)
- Sprach-Effekt: der neue Farbeffekt in 8 Farbpaletten. [Details](#sprachgespräche)
- Embedded 0.2.3: 8 neue Ausdrücke. [Details](#boopface-embedded)

0.9 brachte den 3D-Kopf, das Sprachgesprächs-Kit und das Streicheln. Alle Details im [CHANGELOG](../CHANGELOG.md).

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## BoopFace im Überblick

- Native Web Component, SVG-Rendering + reines JavaScript, keine Laufzeitabhängigkeiten, funktioniert mit jedem Framework
- Eine Avatar-Komponente, die Gefühle zeigt, mit einem Ausdruck für jede Art von Zustand
- Über 40 Ausdrücke, die es lebendig wirken lassen
- Interaktiv: Die Augen folgen dem Zeiger; Ziehen, Quetschen, Drücken, an der Antenne Ziehen und Streicheln lösen eine Reaktion aus
- Flach oder 3D, 22 Kopfformen und 268 Skins, jederzeit wechselbar
- Ereignisse aus KI-Streams steuern die Ausdrücke direkt (AG-UI, OpenAI, Anthropic, Vercel AI SDK), Sprachgespräche inklusive
- Leicht: Der Lite-Build hat etwa 66 KB
- BoopFace Embedded: Dieselben Ausdrücke laufen auf Board-Bildschirmen (ESP32, STM32, Raspberry Pi Pico)

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Schnellstart

```bash
npm install boopface
```

```js
import 'boopface';
```

```html
<boop-face id="avatar" view="3d"></boop-face>
```

Kein Setup-Code nötig: Der Avatar blinzelt und wartet von selbst. `view="3d"` ist der 3D-Kopf der offiziellen Website; ohne es gibt es den flachen Avatar (Standard, und leichter).

```js
const avatar = document.querySelector('#avatar');
avatar.play('success');
```

Ohne npm: `boopface-x.y.z.zip` aus dem [neuesten Release](https://github.com/CX-ArtLab/boopface/releases/latest) herunterladen, neben der Seite entpacken und mit `<script type="module" src="./boopface/boopface.js"></script>` laden.

**Größe** (Übertragungsgröße, gzip)

| Build | Größe |
| --- | --- |
| Lite `import 'boopface/lite'`, ohne Skins | etwa 66 KB |
| Voll, Seite nutzt keine Skins | etwa 81 KB |
| Voll, mit Skins | etwa 161 KB (der Skin-Code lädt beim ersten genutzten Skin) |

Der Wechsel zu 3D lädt etwa 14 KB nach, eine Kopfform etwa 9 KB.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Ausdrücke

```js
avatar.play('success');   // einmal abspielen
avatar.startWaiting();    // warten bis stopWaiting() oder ein anderer Ausdruck
avatar.reset();           // zurück zur Ruhe
```

Wie sich jeder Ausdruck bewegt, siehst du im [Studio](https://boopface.com/demo/?lang=de).

| Aktion | Passt zu |
| --- | --- |
| `idle` | Standardzustand |
| `bored` | Länger ist nichts passiert |
| `waiting-spin` | Warten auf eine Antwort (Standard) |
| `waiting-wrap` | Warten auf eine Antwort |
| `waiting-wave` | Warten auf eine Antwort |
| `waiting-bloom` | Auf eine Antwort warten; gemacht für Sprachdialoge |
| `waiting-cross` | Warten auf eine Antwort; passt auch zu Sprachdialogen |
| `shape-wait` | Warten auf eine Antwort |
| `input` | Nutzer tippt |
| `listening` | Sprache: der Nutzer spricht |
| `speaking` | Sprache: die KI antwortet |
| `affirm` | Verstanden, bestätigt |
| `success` | Aufgabe erledigt |
| `failure` | Aufgabe oder Verbindung fehlgeschlagen |
| `wary` | Aktion braucht eine Bestätigung |
| `inspect` | Etwas prüfen oder überprüfen |
| `observe` | Genau hinsehen, etwas lesen |
| `think` | Nachdenken vor einer Antwort |
| `ponder` | Etwas sorgfältig abwägen |
| `bow` | Dank, Entschuldigung, Gruß |
| `angry` | Inhalt blockiert |
| `refuse` | Anfrage kann oder will es nicht ausführen |
| `shake` | Widerspruch, nicht hinsehen wollen |
| `surprise` | Etwas Unerwartetes |
| `love` | Dank, Zuneigung |
| `wink` | Grüßen, scherzen |
| `smug` | Selbstzufrieden, verspielt |
| `bounce` | Freude, feiern |
| `smug-bounce` | Ein bisschen stolz |
| `dizzy` | Schwindlig, zu viele Informationen |
| `random` | Zufallsauswahl, verspielter Moment |
| `sleep` | Lange keine Aktivität |
| `wake` | Aktivität setzt wieder ein |
| `fly-left` / `fly-right` / `fly-up` / `fly-down` | Senden, losgehen, wechseln |
| `sneeze` | Witzig, kleine Missgeschicke |
| `puppy-eyes` | Bitten, betteln |
| `doze` | Müde, zu lange gewartet |
| `beat` | Musik hören, gute Laune |

Wartestile: `startWaiting({ variant: 'spin' | 'wrap' | 'wave' | 'bloom' | 'cross' })`. Die alten Aktionsnamen aus 0.5 funktionieren bis 1.0, siehe [Umstiegstabelle](../CHANGELOG.md#upgrading-from-05x).

Eine typische Anfrage:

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

## Einstellungen

```html
<boop-face size="160" view="3d" color="#08090b" eye-color="#2bd67b" auto-sleep="30000"></boop-face>
```

| Attribut | Zweck | Laufzeitmethode |
| --- | --- | --- |
| `size` | Avatargröße in Pixeln |  |
| `view` | `2d` (Standard, flach) oder `3d` | `setView()` |
| `color` | Hauptfarbe des Avatars |  |
| `eye-color` | Augenfarbe; `transparent` lässt den Hintergrund durch die Augen scheinen | `setEyeColor()` |
| `eye-style` | Standardmäßig abgerundete Augen; `sharp` bringt die geraden Schnitte zurück |  |
| `skin` | Skin-Nummer, z. B. `301`; weglassen für die flache Farbe | `setSkin()` |
| `auto-sleep` | Leerlaufzeit vor automatischem Schlaf; `0` deaktiviert ihn |  |
| `wake-on` | Automatische Aufwachstrategie: `activity`, `interaction` oder `manual` |  |
| `motion` | Bewegungsstrategie: `auto`, `reduce` oder `full` |  |
| `idle-gaze` | In Ruhe schauen die Augen ab und zu umher; `false` lässt sie geradeaus schauen | `setIdleGaze()` |
| `petting` | Fährst du ein paar Mal mit dem Zeiger über die Stirn, schließt der Avatar die Augen und schmiegt sich an; `false` schaltet es aus | `setPetting()` |
| `press-squeeze` | Mitte gedrückt halten und stauchen; `false` deaktiviert die Geste | `setPressSqueeze()` |
| `antenna` | `false` blendet die Antennenkugel aus |  |
| `antenna-drag` | Antenne ziehen, zurückfedern und schwindlige Reaktion; mit `false` abschalten | `setAntennaDrag()` |

Weitere Methoden: `setPointerFollow(false)` folgt dem Zeiger nicht mehr, `setHeadRoundness(75)` stellt die Kopfrundung ein.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## 3D-Kopf und Augen

- **3D**: `view="3d"` gibt dem Kopf Tiefe und ein gewölbtes Gesicht; er dreht sich wirklich zum Zeiger und kommt mit einem kleinen Federn zur Ruhe. Alle Ausdrücke, Skins und Farben funktionieren wie gewohnt. Der 3D-Code lädt beim ersten Einschalten.
- **Ausdrücke bewegen den Kopf**: Der Kopf dreht sich mit den Augen, nickt und springt. Mit `motion="reduce"` bleibt er still.
- **Runde Augen**: Schlitze wie beim Zusammenkneifen oder Blinzeln haben runde Enden; `eye-style="sharp"` bringt die geraden Schnitte zurück.
- **Augenfarbe**: `eye-color` wirkt beim einfarbigen Avatar und bei 125 Skins; die übrigen 143 behalten ihre strukturierten Augen (siehe `SKINS[Nummer].eyeColor`). `transparent` wirkt bei allen Skins.
- **Interaktion**: Die Augen folgen dem Zeiger; beim Ziehen wackelt der Kopf wie Wackelpudding; Drücken in der Mitte quetscht ihn; die Antenne lässt sich ziehen und federt zurück; bewegt man den Zeiger über der Stirn hin und her, schließt er die Augen und schmiegt sich an.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Kopfformen

22 Kopfformen (19 neu in 0.10): das Original eckig, normal und rund, die Blume mit 4 bis 8 Blütenblättern (5), das Vieleck mit 3 bis 6 Seiten (4) und 10 weitere. Jede Form hat ihre eigene 3D-Tiefe, und alle Ausdrücke, Skins und Interaktionen funktionieren darauf.

```html
<boop-face head-shape="cloud"></boop-face>
```

```js
avatar.setHeadShape('cloud');
avatar.setHeadShape('flower', { petals: 6 }); // Blume: 4–8 Blütenblätter
avatar.setHeadShape('polygon', { sides: 3 }); // Vieleck: 3–6 Seiten
avatar.setHeadShape('original');              // zurück zum Originalkopf
```

| Name | Form | Name | Form | Name | Form |
| --- | --- | --- | --- | --- | --- |
| `original` | Original (`setHeadRoundness()` von eckig bis rund) | `flower` | Blume | `polygon` | Vieleck |
| `pillow` | Kissen | `cloud` | Wolke | `ghost` | Geist |
| `bot` | Flacher Roboter | `fire` | Feuer | `cat` | Katze |
| `water` | Wasser | `alien` | Alien | `helmet` | Helm |
| `retro-bot` | Retro-Roboter |  |  |  |  |

Nur `original`, `bot` und `retro-bot` tragen die Antenne. Kopfformen gibt es im vollen und im Lite-Build; ihr Code lädt, wenn zum ersten Mal eine Form benutzt wird. `HEAD_SHAPES` listet alle Namen.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Skins

268 Skins in 22 Serien, vom Zeiger beleuchtet, alles reines SVG. Die Nummern ändern sich nie: zuerst die Seriennummer, dann zwei Ziffern für den Skin (305 = Serie 3, Skin 5).

```html
<boop-face skin="301"></boop-face>
```

```js
avatar.setSkin(102);
avatar.setSkin(null); // zurück zu einer einfachen Farbe
```

<img src="../assets/readme/boopface-skin-gallery.jpg" alt="BoopFace-Skins: Auswahl, Serienfilter und Suche" width="100%">

| Serie | Nummern | Serie | Nummern | Serie | Nummern |
| --- | --- | --- | --- | --- | --- |
| Glasur | 101–106 | Eisglas | 201–206 | Gummi | 301–312 |
| Bonbonglas | 401–406 | Acryl | 501–512 | Gelee | 601–616 |
| Verlauf | 701–712 | Milchglas | 801–806 | Metall | 901–930 |
| Edelsteine und Keramik | 1001–1012 | Holz | 1101–1106 | Bälle | 1201–1210 |
| Klar und schimmernd | 1301–1305 | Stoff und Leder | 1401–1412 | Süßes und Obst | 1501–1526 |
| Natur | 1601–1612 | Muster und Technik | 1701–1717 | Glitzerglas ✨ | 1801–1810 |
| Hardware ✨ | 1901–1924 | Tiere ✨ | 2101–2114 | Rauchglas ✨ | 2201–2207 |
| Spiegelglas ✨ | 2301–2309 |  |  |  |  |

✨ Neue Serien in 0.10.

Alle Skins auf der [Skins-Seite im Studio](https://boopface.com/demo/?lang=de#skins). `await loadSkins()` lädt sie vorab; `SKINS`, `SKIN_SERIES` und `SKIN_NAMES` liefern Namen, Serien und Nummern.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## KI anbinden

Gib `connectAgent()` den Stream, den dein KI-SDK liefert, und der Avatar zeigt von selbst Denken, Tool-Aufrufe, Antworten, Fertig und Fehler.

```js
import { connectAgent } from 'boopface';

const agent = connectAgent(avatar);
for await (const event of agent.track(stream)) {
  // Antwort wie gewohnt anzeigen
}
```

Unterstützt AG-UI, OpenAI (Responses, Realtime, Chat Completions), Anthropic Messages, das Vercel AI SDK und den Status von `useChat`. Elemente lassen sich auch einzeln mit `agent.handle(event)` übergeben, oder ein Zustand wie `agent.handle('thinking')`.

| Zustand | Standardausdruck | Zustand | Standardausdruck |
| --- | --- | --- | --- |
| `thinking` | `waiting-spin` | `done` | `success` |
| `tool` | `waiting-wave` | `error` | `failure` |
| `replying` | `idle` | `refused` | `refuse` |
| `approval` | `wary` | `cancelled` | `idle` |
| `listening` | `listening` | `speaking` | `speaking` |
| `typing` | `input` | `idle` | `idle` |

Andere Ausdrücke verwenden:

```js
connectAgent(avatar, { actions: { replying: 'input', tool: 'inspect' } });
```

Der Chat im [Studio](https://boopface.com/demo/?lang=de#agent) ist eine lokale Simulation, die zeigt, wie der Avatar den Ausdruck wechselt, wenn eine Antwort eintrifft; es ist keine echte KI angebunden. Im echten Einsatz sind es die paar Zeilen oben: Gib `connectAgent()` den Stream, den dein KI-SDK liefert. Unter Code › KI anbinden siehst du, wie jedes Format angebunden wird.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Sprachgespräche

Jede Runde eines Sprachassistenten ist Zuhören, Nachdenken, Sprechen. BoopFace hat dazu passende Ausdrücke, die fließend ineinander übergehen:

```js
avatar.startListening();                   // der Nutzer spricht
avatar.startWaiting({ variant: 'bloom' }); // die KI denkt nach
avatar.startSpeaking();                    // die KI antwortet
avatar.setVoiceLevel(0.6);                 // optional: Lautstärke 0–1
```

**Farbeffekt**: Beim Zuhören und Sprechen steigt farbiges Licht vom unteren Rand des Kopfes auf; beim Nachdenken wird daraus ein Funkeln bunter Punkte; ein fließender Farbring läuft um den Rand. Funktioniert auf dem einfarbigen Kopf und auf jedem Skin, in 8 Farbpaletten.

```html
<boop-face voice-look="colorful"></boop-face>
```

```js
avatar.setVoiceLook('ocean'); // andere Farbpalette
avatar.setVoiceLook(null);    // aus, zurück zum Standard-Look
```

Farbpaletten: `colorful` Regenbogen, `ocean` Ozean, `sunset` Sonnenuntergang, `forest` Wald, `candy` Bonbon, `ice` Eis, `gold` Gold, `mono` Schwarzweiß. Der Code des Farbeffekts lädt beim ersten Einschalten.

Mit `connectAgent()` wechselt es automatisch (OpenAI Realtime, ElevenLabs und mehr). Bekommt `connectAudio()` das Mikrofon und das Antwort-Audio, bewegen sich die Augen mit der echten Lautstärke:

```js
const agent = connectAgent(avatar);
events.onmessage = ({ data }) => agent.handle(JSON.parse(data));
agent.connectAudio({ input: microphone, output: replyAudio });
```

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## React und Vue

Für React 18 und 19 gibt es eine fertige Komponente, die auch in Next.js und anderen serverseitig gerenderten Apps funktioniert.

```jsx
import { useRef } from 'react';
import { BoopFace, connectAgent } from 'boopface/react';

export function Avatar() {
  const agent = useRef(null);
  return <BoopFace size={140} skin="301" onReady={avatar => { agent.current = connectAgent(avatar); }} />;
}
```

Einstellungen sind camelCase-Props (`eyeColor`, `headShape`, `autoSleep` …), Events heißen `onFaceState` und `onActionState`, und `ref` ist das `<boop-face>`-Element mit allen Methoden. Für den Lite-Build einmal am Anfang der App `import 'boopface/lite'` hinzufügen.

Vue 3 braucht die Deklaration des Custom Elements in `vite.config.js`:

```js
vue({ template: { compilerOptions: { isCustomElement: tag => tag === 'boop-face' } } })
```

Beispiele, die beim Öffnen laufen, ohne Build: [`react.html`](../examples/react.html), [`vue.html`](../examples/vue.html), [`basic.html`](../examples/basic.html). Die Komponente sendet die Ereignisse `face-state` (was angezeigt wird) und `action-state` (Beginn und Ende von Aktionen); [`accessibility.html`](../examples/accessibility.html) zeigt Ansagen für Screenreader. TypeScript-Typen sind enthalten.

<a id="boopface-embedded"></a>

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## BoopFace Embedded

<p align="center">
  <img src="../assets/readme/boopface-embedded.jpg" alt="BoopFace Embedded: dieselben Augenausdrücke auf Board-Bildschirmen mit ESP32, STM32 und Raspberry Pi Pico">
</p>

Dieselben Augenausdrücke auf Roboter- und Board-Bildschirmen. Eine kleine C++11-Engine mit 41 Ausdrücken; Firmware-Beispiele decken 62 Board-Bildschirm-Kombinationen mit ESP32, ESP32-S3, ESP32-C3, STM32 und Raspberry Pi Pico ab (runde und eckige TFTs, Leistenbildschirme, AMOLED, monochrome OLEDs).

<img src="../assets/readme/boopface-embedded-simulator.jpg" alt="BoopFace Embedded Studio: Augen auf einem Board-Bildschirm, Ausdrucksknöpfe und die Bildschirmliste" width="100%">

1. **Vorschau**: Der [Online-Simulator](https://boopface.com/hardware/?lang=de) nutzt dieselbe Engine und simuliert 58 Bildschirme, so siehst du es auch ohne Board.
2. **Export**: Layout, Farben und Bildrate einstellen, den Reiter **Firmware** öffnen und auf **Datei herunterladen** klicken; `eyes_settings.h` im vollständigen Projekt nach `embedded/examples/arduino/` legen (neben `main.cpp`) und bauen. Das ZIP der Arduino-Bibliothek enthält diese Dateien nicht; siehe die [Schritte](../embedded/README.de.md#im-simulator-einstellen-direkt-aufs-board).
3. **Installation**: In der Arduino IDE `BoopFace-Embedded-0.2.3.zip` von der [Release-Seite](https://github.com/CX-ArtLab/boopface/releases/tag/embedded-v0.2.3) hinzufügen; in PlatformIO `lib_deps = cxlab/BoopFace@^0.2.3` verwenden.

```cpp
#include <BoopFace.h>
boopface::Eyes eyes;
uint8_t pixels[4800]; // 240 x 160, 1-Bit-Pixel

boopface::EyesConfig config;

void setup() { eyes.begin(config, pixels, sizeof pixels, millis()); }
void loop()  { if (eyes.update(millis())) { /* eyes.data() an den Bildschirm senden */ } }
// eyes.play("success", millis());
```

Experimentell: Alle Konfigurationen bauen in der CI, aber nicht alle wurden auf echter Hardware geprüft. [Hardware-Berichte](https://github.com/CX-ArtLab/boopface/issues/new?template=hardware_report.yml) sind willkommen. Vollständige Anleitung: [Embedded-Dokumentation](../embedded/README.de.md).

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Weiteres

- **Umstieg von Agent Robot Avatar**: in 0.8 umbenannt, gleiche Nutzung. `npm uninstall agent-robot-avatar && npm install boopface` ausführen; das alte Tag `<agent-robot-avatar>` funktioniert bis 1.0.
- **Kompatibilität**: moderne Browser mit ES Modules, Custom Elements und Web Animations; automatische Tests laufen in Chromium, Firefox und WebKit.
- **Version**: **Web v0.10.3**, Embedded v0.2.3 (experimentell). Bis 1.0 ändert sich die API behutsam.
- **Showcase**: [Projekte der Community](../SHOWCASE.md), [eigenes einreichen](https://github.com/CX-ArtLab/BoopFace/issues/new?template=showcase-submission.yml).
- **Mitmachen**: Issues und Pull Requests sind willkommen; bitte zuerst [`CONTRIBUTING.md`](../CONTRIBUTING.md) lesen.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Lizenz und Figur

Der Code steht unter der [MIT-Lizenz](../LICENSE): in deinen Apps nutzen, ändern und weitergeben. Die Figur BoopFace, ihr Aussehen, Name und visuelle Identität sind Originalentwürfe von CX ArtLab; die MIT-Lizenz überträgt sie nicht und erlaubt nicht, sie als Originalfigur oder Marke eines anderen auszugeben.

BoopFace ist ein unabhängiges Open-Source-Projekt, weder mit einer KI-Plattform oder Marke verbunden noch von ihr unterstützt; Produktnamen werden nur zur Beschreibung von Einsatzzwecken genannt.

<p align="center">
  <img src="../assets/readme/divider.svg" width="100%" height="1" alt="">
</p>

## Spendier mir einen Kaffee

Wenn dir dieses Projekt nützlich ist, kannst du mir einen Kaffee spendieren.

<a href='https://ko-fi.com/P0E625WIOI' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi6.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
