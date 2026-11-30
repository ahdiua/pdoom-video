import type { EngineOptions } from '@ahdiua/web-animation-engine';
import { F, loadFonts } from './type';
import { Hud, PDoom } from './hud';
import { loadStrokeFonts } from './stroke';

export const filmOptions: EngineOptions = {
  loadAssets: () => Promise.all([loadFonts(), loadStrokeFonts()]),
  createHud: (captions, lyrics) => new Hud(new PDoom(lyrics), captions),
  calibrationFont: F.mono,
  hdrPreviewDither: 1 / 255,
  flashLimit: 'headroom',
  hdrExportDither: 1 / 255,
  profileScenes: ['shoggoth', 'paperclips', 'ilya'],
};
