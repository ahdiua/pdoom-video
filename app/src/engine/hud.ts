import { createReadoutPreset } from '@ahdiua/web-animation-engine/presets/readout';
import { F } from './type';
import { rgba } from './palette';
export { PDoom, formatPDoom, type Caption, type HudState } from '@ahdiua/web-animation-engine/presets/readout';
export const { Hud, drawReadout } = createReadoutPreset(F, rgba);
export type Hud = InstanceType<typeof Hud>;
