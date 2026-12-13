import { useRef } from 'react';
import BoopFaceDefault, { BoopFace, connectAgent, type BoopFaceAgent, type BoopFaceProps } from 'boopface/react';
import type { BoopFace as BoopFaceElement } from 'boopface';

export function Avatar() {
  const avatar = useRef<BoopFaceElement>(null);
  const agent = useRef<BoopFaceAgent | null>(null);
  return (
    <>
      <BoopFace
        ref={avatar}
        size={140}
        view="3d"
        skin="301"
        headShape="cat"
        eyeColor="transparent"
        eyeStyle="sharp"
        voiceLook="ocean"
        autoSleep={0}
        wakeOn="interaction"
        motion="reduce"
        idleGaze={false}
        petting="false"
        antenna={false}
        pointerFollow={false}
        headRoundness={60}
        className="avatar"
        style={{ margin: 8 }}
        aria-label="Assistant"
        onReady={face => { agent.current = connectAgent(face); void face.play('wink'); }}
        onFaceState={event => { const state: string = event.detail.state; void state; }}
        onActionState={event => { void event.detail.phase; }}
      />
      <BoopFaceDefault skin={1717} />
      {/* The plain tag type-checks once 'boopface/react' is imported. */}
      <boop-face size="120" head-shape="ghost" eye-color="#2bd67b" />
    </>
  );
}

const props: BoopFaceProps = { skin: '101' };
void props;

// @ts-expect-error unknown skin number
const badSkin: BoopFaceProps = { skin: '9999' };
// @ts-expect-error unknown head shape
const badShape: BoopFaceProps = { headShape: 'square' };
// @ts-expect-error view is 2d or 3d
const badView: BoopFaceProps = { view: '4d' };
void badSkin; void badShape; void badView;
