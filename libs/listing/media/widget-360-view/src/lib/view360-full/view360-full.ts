import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Button } from '@marketplace/design-system/button';
import { View360Turning } from '../view360-turning';

/** Drag it, or use the buttons below it. */
@Component({
  selector: 'listing-view360-full',
  imports: [Button, MediaImage, TextPipe, View360Turning],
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
    <div class="buttons">
      <button type="button" dsButton variant="secondary" (click)="turn(-1)">
        {{ 'Turn left' | text }}
      </button>
      <span aria-live="polite">{{
        'Side {number} of {count}'
          | text: { number: side() + 1, count: pictures().length }
      }}</span>
      <button type="button" dsButton variant="secondary" (click)="turn(1)">
        {{ 'Turn right' | text }}
      </button>
    </div>`,
  styles: `
    .frame {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
    }
    .frame {
      cursor: grab;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin-block-start: calc(var(--space) * 3);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class View360Full {
  readonly pictures = input.required<readonly Picture[]>();

  protected readonly side = signal(0);

  protected turn(by: number): void {
    const count = this.pictures().length;
    this.side.update((side) => (side + by + count) % count);
  }
}
