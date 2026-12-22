import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Icon } from '@marketplace/design-system/icon';
import { View360Turning } from '../view360-turning';

/** Nothing but the thing itself, which follows the finger. */
@Component({
  selector: 'listing-view360-drag',
  imports: [Icon, MediaImage, TextPipe, View360Turning],
  template: `<div
      class="frame"
      [listing360ViewTurning]="pictures().length"
      [(side)]="side"
    >
      <core-media-image
        ratio="4 / 3"
        [picture]="pictures()[side()]"
        [sizes]="{ phone: '100vw', desktop: '50vw' }"
      />
    </div>
    <p><ds-icon name="drag" /> {{ 'Drag to turn it' | text }}</p>`,
  styles: `
    .frame {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
    }
    .frame {
      cursor: grab;
    }
    p {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class View360Drag {
  readonly pictures = input.required<readonly Picture[]>();

  protected readonly side = signal(0);
}
