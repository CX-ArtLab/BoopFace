import BoopFace, { VERSION, SKIN_NAMES, HEAD_SHAPES, VOICE_LOOKS, connectAgent, type BoopFaceAction } from 'boopface/lite';

const avatar = new BoopFace();
const action: BoopFaceAction = 'love';
avatar.play(action);
const version: string = VERSION;
void version;
// @ts-expect-error the lite build has no skin catalog to use
void SKIN_NAMES;
void connectAgent(avatar).handle('done');
// Head shapes are in the lite build too (loaded on first use).
void HEAD_SHAPES;
avatar.setHeadShape('cat');
void VOICE_LOOKS;
avatar.setVoiceLook('gold');
avatar.play('sneeze');
