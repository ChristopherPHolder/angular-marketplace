import {
  DOCUMENT,
  Directive,
  afterRenderEffect,
  inject,
  input,
  output,
} from '@angular/core';

/** Says once that it is time, but never while another dialog is open. */
@Directive({ selector: '[layoutOpenAfter]' })
export class OpenAfter {
  /** In seconds. Nothing happens without it. */
  readonly layoutOpenAfter = input.required<number | undefined>();
  readonly timeToOpen = output<void>();

  constructor() {
    const document = inject(DOCUMENT);
    afterRenderEffect((onCleanup) => {
      const seconds = this.layoutOpenAfter();
      if (seconds === undefined) return;
      const timer = setTimeout(() => {
        if (!document.querySelector('dialog[open]')) this.timeToOpen.emit();
      }, seconds * 1000);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
