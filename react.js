'use client';
// React wrapper (0.10.2): import { BoopFace } from 'boopface/react'.
//
// A thin layer over <boop-face>, nothing more:
//   - settings are camelCase props (eyeColor, headShape ...) written to the
//     element's attributes; only props that change are written, so a skin set
//     through the ref with setSkin() is not undone by the next render;
//   - events are onFaceState / onActionState / onHeadRoundnessChange, the same
//     in React 18 and 19;
//   - the component code downloads in the browser after the first render, so
//     server rendering (Next.js, Remix) never runs it. onReady(avatar) says
//     when the methods can be called. If the page already imported
//     'boopface' or 'boopface/lite', that build is used and nothing more loads.
//   - the ref is the <boop-face> element itself.
import { createElement, forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, version } from 'react';

export { connectAgent } from './src/boopface-agent.js';

const ATTRIBUTES = Object.freeze({
  size: 'size',
  view: 'view',
  color: 'color',
  eyeColor: 'eye-color',
  eyeStyle: 'eye-style',
  skin: 'skin',
  headShape: 'head-shape',
  voiceLook: 'voice-look',
  autoSleep: 'auto-sleep',
  wakeOn: 'wake-on',
  motion: 'motion',
  idleGaze: 'idle-gaze',
  petting: 'petting',
  pressSqueeze: 'press-squeeze',
  antenna: 'antenna',
  antennaDrag: 'antenna-drag',
});

const EVENTS = Object.freeze({
  onFaceState: 'face-state',
  onActionState: 'action-state',
  onHeadRoundnessChange: 'head-roundness-change',
});

// React 18 writes className on a custom element as a "classname" attribute.
const CLASS_PROP = Number.parseInt(version, 10) < 19 ? 'class' : 'className';

// Layout effects warn during server rendering in React 18; they only matter in the browser.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

let loading = null;
function loadBoopFace() {
  if (loading) return loading;
  if (typeof customElements === 'undefined' || customElements.get('boop-face')) return Promise.resolve();
  loading = import('./boopface.js').then(() => customElements.whenDefined('boop-face'));
  return loading;
}

export const BoopFace = forwardRef(function BoopFace(props, ref) {
  const { onReady, pointerFollow, headRoundness, children, ...rest } = props;
  const element = useRef(null);
  const written = useRef({});
  const latest = useRef(props);
  latest.current = props;
  const [ready, setReady] = useState(false);

  const passThrough = {};
  for (const key of Object.keys(rest)) {
    if (!(key in ATTRIBUTES) && !(key in EVENTS)) passThrough[key === 'className' ? CLASS_PROP : key] = rest[key];
  }

  useImperativeHandle(ref, () => element.current, []);

  useBrowserLayoutEffect(() => {
    const avatar = element.current;
    for (const [prop, name] of Object.entries(ATTRIBUTES)) {
      const value = rest[prop] == null ? null : String(rest[prop]);
      if (value === (written.current[prop] ?? null)) continue;
      written.current[prop] = value;
      if (value === null) avatar.removeAttribute(name);
      else avatar.setAttribute(name, value);
    }
  });

  useEffect(() => {
    const avatar = element.current;
    const listeners = Object.entries(EVENTS).map(([prop, type]) => {
      const listener = event => latest.current[prop]?.(event);
      avatar.addEventListener(type, listener);
      return [type, listener];
    });
    return () => listeners.forEach(([type, listener]) => avatar.removeEventListener(type, listener));
  }, []);

  useEffect(() => {
    let live = true;
    loadBoopFace().then(
      () => { if (live) setReady(true); },
      error => console.error('boopface: the avatar code failed to load.', error),
    );
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (ready && pointerFollow != null) element.current.setPointerFollow(Boolean(pointerFollow));
  }, [ready, pointerFollow]);

  useEffect(() => {
    if (ready && headRoundness != null) element.current.setHeadRoundness(Number(headRoundness));
  }, [ready, headRoundness]);

  useEffect(() => {
    if (ready) latest.current.onReady?.(element.current);
  }, [ready]);

  return createElement('boop-face', { ...passThrough, ref: element }, children);
});

export default BoopFace;
