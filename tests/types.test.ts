import BoopFace, {
  HEAD_SHAPES,
  VOICE_LOOKS,
  SKIN_NAMES,
  SKIN_SERIES,
  SKINS,
  VERSION,
  type BoopFaceAction,
  type BoopFaceActionPhase,
  type BoopFaceActionSource,
  type BoopFaceActionStateDetail,
  type BoopFaceCanonicalAction,
  type BoopFaceHeadShape,
  type BoopFaceVoiceLook,
  type BoopFaceMotion,
  type BoopFaceSkin,
  type BoopFaceState,
  type BoopFaceWakeOn,
} from 'boopface';

const avatar = new BoopFace();
const action: BoopFaceAction = 'success';
const wakeOn: BoopFaceWakeOn = 'interaction';
const motion: BoopFaceMotion = 'reduce';

void avatar.play(action);
void avatar.startWaiting();
void avatar.startWaiting({ variant: 'wrap' });
void avatar.play('waiting-wrap');
void avatar.startWaiting({ variant: 'wave' });
void avatar.play('waiting-wave');
void avatar.play('love');
const loveState: BoopFaceState = 'love';
const loveCanonical: BoopFaceCanonicalAction = 'love';
void avatar.play('random');
void avatar.play('slot');
const randomState: BoopFaceState = 'random';
const randomCanonical: BoopFaceCanonicalAction = 'random';
void loveState;
void loveCanonical;
void randomState;
void randomCanonical;
void avatar.sleep();
void avatar.wake();
void avatar.input();
void avatar.input(false);
avatar
  .stopWaiting()
  .setPointerFollow(false)
  .setAntennaFlash(true)
  .setHeadRoundness(50)
  .setSkin('1001')
  .setSkin(1717)
  .setSkin(null)
  .reset();

const roundness: number = avatar.getHeadRoundness();
const skin: BoopFaceSkin | null = avatar.getSkin();
void skin;
const firstSkin: BoopFaceSkin | undefined = SKIN_NAMES[0];
void firstSkin;
const skinTitle: string = SKINS['301'].titleEn;
void skinTitle;
const seriesSkins: readonly BoopFaceSkin[] | undefined = SKIN_SERIES[0]?.skins;
void seriesSkins;
// @ts-expect-error skins are numbered, not named
avatar.setSkin('obsidian');
const version: string = VERSION;
const element: BoopFace = document.createElement('boop-face');

avatar.addEventListener('face-state', event => {
  const state: BoopFaceState = event.detail.state;
  void state;
});

avatar.addEventListener('action-state', event => {
  const detail: BoopFaceActionStateDetail = event.detail;
  const canonical: BoopFaceCanonicalAction = detail.action;
  const phase: BoopFaceActionPhase = detail.phase;
  const source: BoopFaceActionSource = detail.source;
  void canonical;
  void phase;
  void source;
});

avatar.addEventListener('head-roundness-change', event => {
  const value: number = event.detail.value;
  const eventVersion: string = event.detail.version;
  void value;
  void eventVersion;
});

// @ts-expect-error Unknown actions must be rejected by TypeScript.
avatar.play('not-a-real-action');
// @ts-expect-error Wake policy values are a closed set.
const invalidWakeOn: BoopFaceWakeOn = 'always';
// @ts-expect-error Motion policy values are a closed set.
const invalidMotion: BoopFaceMotion = 'minimal';

void roundness;
void version;
void element;
void wakeOn;
void motion;
void invalidWakeOn;
void invalidMotion;


// connectAgent: AI stream events drive the avatar.
import { connectAgent, type BoopFaceAgentState } from 'boopface';
const agent = connectAgent(avatar, {
  actions: { replying: 'input', tool: 'inspect', done: null, error: face => face.play('refuse') },
  onChange: (state: BoopFaceAgentState, previous: BoopFaceAgentState) => void [state, previous],
});
const agentState: BoopFaceAgentState = agent.handle({ type: 'RUN_STARTED' });
void agentState;
void agent.handle('thinking');
connectAgent('#avatar').reset();
async function followStream(stream: AsyncIterable<{ type: string }>) {
  for await (const part of agent.track(stream)) void part.type;
}
void followStream;
// @ts-expect-error unknown state
connectAgent(avatar, { actions: { talking: 'idle' } });
// @ts-expect-error unknown action
connectAgent(avatar, { actions: { done: 'party' } });

// Voice conversation.
void avatar.startListening();
void avatar.startWaiting({ variant: 'bloom' });
void avatar.startSpeaking();
avatar.setVoiceLevel(0.4);
avatar.setVoiceLevel([0.2, 0.6]);
void avatar.play('waiting-bloom');
const speakingState: BoopFaceState = 'speaking';
void speakingState;
const voiceAgent = connectAgent(avatar, { actions: { listening: 'listening', speaking: 'speaking', thinking: 'waiting-bloom' } });
const stopAudio: () => void = voiceAgent.connectAudio({ input: new MediaStream() });
stopAudio();
// @ts-expect-error the voice set has no variants
void avatar.startSpeaking({ variant: 'bars' });

// 0.10: head shapes.
const shapeName: BoopFaceHeadShape | undefined = HEAD_SHAPES[0];
void shapeName;
avatar.setHeadShape('cloud').setHeadShape('flower', { petals: 6 }).setHeadShape('polygon', { sides: 3 });
const shownShape: BoopFaceHeadShape = avatar.getHeadShape();
void shownShape;
// @ts-expect-error not a head shape
avatar.setHeadShape('banana');

// 0.10: new expressions and the voice look.
for (const name of ['fly-left', 'fly-right', 'fly-up', 'fly-down', 'sneeze', 'puppy-eyes', 'doze', 'beat'] as const) avatar.play(name);
const look: BoopFaceVoiceLook | undefined = VOICE_LOOKS[0];
void look;
avatar.setVoiceLook('ocean').setVoiceLook(null);
const shownLook: BoopFaceVoiceLook | null = avatar.getVoiceLook();
void shownLook;
// @ts-expect-error not a palette
avatar.setVoiceLook('rainbow');

// view is writable, for frameworks that set properties.
avatar.view = '3d';
// @ts-expect-error not a view
avatar.view = '4d';
