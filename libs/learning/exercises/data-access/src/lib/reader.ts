import { DOCUMENT, DestroyRef, Service, inject } from '@angular/core';

/** Reads something out, for children who can't read yet. */
@Service()
export class Reader {
  private readonly window = inject(DOCUMENT).defaultView;
  /** Not on the server, and not in every browser. */
  private readonly voice = this.window?.speechSynthesis;
  readonly canRead = Boolean(this.voice);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  read(text: string, language?: string): void {
    if (!this.voice || !this.window) return;
    this.stop();
    const said = new SpeechSynthesisUtterance(text);
    if (language) said.lang = language;
    said.rate = 0.9;
    this.voice.speak(said);
  }

  stop(): void {
    this.voice?.cancel();
  }
}
