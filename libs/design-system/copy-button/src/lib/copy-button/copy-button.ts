import {
  Component,
  DOCUMENT,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Button, ButtonVariant } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/** Long enough to read, short enough to copy once more. */
const SHOWN = 4000;

/**
 * Puts a code or a link into the clipboard and says that it is there. Where a
 * browser doesn't allow it, `failedLabel` says what else to do.
 */
@Component({
  selector: 'ds-copy-button',
  imports: [Button, Icon],
  template: `
    <button dsButton type="button" [variant]="variant()" (click)="copy()">
      <ds-icon [name]="state() === 'copied' ? 'check' : 'copy'" />
      <span aria-live="polite">{{ words() }}</span>
    </button>
  `,
})
export class CopyButton {
  private readonly browser = inject(DOCUMENT).defaultView;
  private timer?: ReturnType<typeof setTimeout>;

  readonly text = input.required<string>();
  readonly label = input.required<string>();
  readonly copiedLabel = input.required<string>();
  readonly failedLabel = input.required<string>();
  readonly variant = input<ButtonVariant>('secondary');

  protected readonly state = signal<'ready' | 'copied' | 'failed'>('ready');
  protected readonly words = computed(
    () =>
      ({
        ready: this.label(),
        copied: this.copiedLabel(),
        failed: this.failedLabel(),
      })[this.state()],
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    // Not every browser has it, such as on a page without https.
    const clipboard = this.browser?.navigator.clipboard as
      | Clipboard
      | undefined;
    try {
      if (!clipboard) throw new Error('No clipboard');
      await clipboard.writeText(this.text());
      this.state.set('copied');
    } catch {
      this.state.set('failed');
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.state.set('ready'), SHOWN);
  }
}
