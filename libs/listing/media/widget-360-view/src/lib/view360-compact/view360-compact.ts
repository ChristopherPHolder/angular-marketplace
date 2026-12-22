import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Icon } from '@marketplace/design-system/icon';

/** A small one that turns once when somebody presses it. */
@Component({
  selector: 'listing-view360-compact',
  imports: [Icon, MediaImage, TextPipe],
  template: `<button
    type="button"
    [attr.aria-label]="'Turn it' | text"
    (click)="side.set((side() + 1) % pictures().length)"
  >
    <core-media-image
      ratio="4 / 3"
      [picture]="pictures()[side()]"
      [sizes]="{ phone: '100vw', desktop: '50vw' }"
    />
    <ds-icon name="refresh" />
  </button>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 16rem;
    }
    button {
      position: relative;
      display: block;
      inline-size: 100%;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: pointer;
    }
    ds-icon {
      position: absolute;
      inset-block-end: calc(var(--space) * 2);
      inset-inline-end: calc(var(--space) * 2);
      padding: calc(var(--space) * 2);
      border-radius: 50%;
      background: var(--color-surface);
    }
  `,
})
export class View360Compact {
  readonly pictures = input.required<readonly Picture[]>();

  protected readonly side = signal(0);
}
