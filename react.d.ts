// React wrapper (0.10.2): import { BoopFace } from 'boopface/react'.
import type { DetailedHTMLProps, ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from 'react';
import type {
  BoopFace as BoopFaceElement,
  BoopFaceActionStateDetail,
  BoopFaceHeadShape,
  BoopFaceMotion,
  BoopFaceSkin,
  BoopFaceState,
  BoopFaceVoiceLook,
  BoopFaceWakeOn,
} from './index.js';

export { connectAgent } from './index.js';
export type { BoopFaceAgent, BoopFaceAgentOptions, BoopFaceAgentState } from './index.js';

/** On/off settings also take the strings `'true'` and `'false'`, as in HTML. */
type Toggle = boolean | 'true' | 'false';

/** The settings of `<boop-face>`, as camelCase props. Leaving one out keeps the avatar's default. */
export interface BoopFaceSettings {
  /** Size in pixels. */
  size?: number | string;
  /** `2d` (default, flat) or `3d`. */
  view?: '2d' | '3d';
  /** Main avatar color. */
  color?: string;
  /** Eye colour; `transparent` lets the background show through the eyes. */
  eyeColor?: string;
  /** Rounded eyes by default; `sharp` brings back the straight cuts. */
  eyeStyle?: 'round' | 'sharp';
  /** Skin number, such as `301`. */
  skin?: BoopFaceSkin | number;
  headShape?: BoopFaceHeadShape;
  voiceLook?: BoopFaceVoiceLook;
  /** Idle time in milliseconds before automatic sleep; `0` disables it. */
  autoSleep?: number | string;
  wakeOn?: BoopFaceWakeOn;
  motion?: BoopFaceMotion;
  idleGaze?: Toggle;
  petting?: Toggle;
  pressSqueeze?: Toggle;
  /** `false` hides the antenna ball. */
  antenna?: Toggle;
  antennaDrag?: Toggle;
}

export interface BoopFaceProps extends BoopFaceSettings, Omit<HTMLAttributes<BoopFaceElement>, 'color'> {
  /** `false` stops the eyes following the pointer. */
  pointerFollow?: boolean;
  /** Head roundness, 0 to 100. */
  headRoundness?: number;
  /**
   * Called once the avatar's code has loaded and its methods can be called,
   * for example `onReady={avatar => { agent.current = connectAgent(avatar); }}`.
   */
  onReady?: (avatar: BoopFaceElement) => void;
  onFaceState?: (event: CustomEvent<{ state: BoopFaceState }>) => void;
  onActionState?: (event: CustomEvent<BoopFaceActionStateDetail>) => void;
  onHeadRoundnessChange?: (event: CustomEvent<{ value: number; version: string }>) => void;
}

/**
 * The avatar as a React component (React 18 and 19). The ref is the
 * `<boop-face>` element; its methods work once `onReady` has been called.
 * Safe in server rendering: the avatar code downloads in the browser.
 */
export declare const BoopFace: ForwardRefExoticComponent<BoopFaceProps & RefAttributes<BoopFaceElement>>;
export default BoopFace;

/** Attributes of the plain `<boop-face>` tag in JSX, for pages that write the tag directly. */
export type BoopFaceTagProps = DetailedHTMLProps<HTMLAttributes<BoopFaceElement>, BoopFaceElement> & {
  size?: number | string;
  view?: '2d' | '3d';
  color?: string;
  'eye-color'?: string;
  'eye-style'?: 'round' | 'sharp';
  skin?: BoopFaceSkin | number;
  'head-shape'?: BoopFaceHeadShape;
  'voice-look'?: BoopFaceVoiceLook;
  'auto-sleep'?: number | string;
  'wake-on'?: BoopFaceWakeOn;
  motion?: BoopFaceMotion;
  'idle-gaze'?: Toggle;
  petting?: Toggle;
  'press-squeeze'?: Toggle;
  antenna?: Toggle;
  'antenna-drag'?: Toggle;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'boop-face': BoopFaceTagProps;
    }
  }
}
