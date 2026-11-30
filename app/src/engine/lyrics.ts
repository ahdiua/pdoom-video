export * from '@ahdiua/web-animation-engine/lyrics';
import { Lyrics as CommonLyrics, type Line } from '@ahdiua/web-animation-engine/lyrics';

export class Lyrics extends CommonLyrics {
  static override lineCharProgress(l: Line, t: number): number {
    let chars = 0;
    for (const w of l.words) {
      const p = Lyrics.wordProgress(w, t);
      chars += p * w.w.length;
      if (p < 1) break;
      chars += 1; // the space
    }
    return Math.min(chars, l.text.length);
  }
}
