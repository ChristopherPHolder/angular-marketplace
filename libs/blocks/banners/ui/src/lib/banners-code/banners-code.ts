import { Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';

/**
 * The code of a promotion, to copy with one press. Its text can be selected
 * where copying isn’t allowed.
 */
@Component({
  selector: 'blocks-banners-code',
  imports: [Icon, TextPipe],
  template: `<button
      type="button"
      [attr.aria-label]="'Copy the code {code}' | text: { code: code() }"
      (click)="copy()"
    >
      <span class="code">{{ code() }}</span>
      <ds-icon [name]="isCopied() ? 'check' : 'copy'" />
    </button>
    <span class="said" role="status">{{
      (isCopied() ? 'Copied' : '') | text
    }}</span>`,
  styles: `
    :host {
      display: inline-block;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 40px;
      padding: 0 calc(var(--space) * 3);
      border: 1.5px dashed currentcolor;
      border-radius: var(--radius);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: copy;
    }
    button:focus-visible {
      outline: 2px solid currentcolor;
      outline-offset: 2px;
    }
    @media (hover: hover) {
      button:hover {
        background: color-mix(in srgb, currentcolor 12%, transparent);
      }
    }
    @media (pointer: coarse) {
      button {
        min-block-size: 44px;
      }
    }
    .code {
      font:
        600 0.9375rem ui-monospace,
        monospace;
      letter-spacing: 0.06em;
      user-select: all;
    }
    .said {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
})
export class BannersCode {
  private readonly window = inject(DOCUMENT).defaultView;

  readonly code = input.required<string>();

  protected readonly isCopied = signal(false);

  protected async copy(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(this.code());
      this.isCopied.set(true);
    } catch {
      // The browser doesn't allow it here. The code is there to read.
    }
  }
}
