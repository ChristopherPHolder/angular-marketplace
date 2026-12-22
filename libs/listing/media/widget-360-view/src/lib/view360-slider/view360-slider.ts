import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Slider } from '@marketplace/design-system/slider';

/** With a slider below it, which also works with a keyboard. */
@Component({
  selector: 'listing-view360-slider',
  imports: [MediaImage, Slider, TextPipe],
  template: `<div class="frame">
      <core-media-image
        ratio="4 / 3"
        [picture]="pictures()[side()]"
        [sizes]="{ phone: '100vw', desktop: '50vw' }"
      />
    </div>
    <ds-slider
      [label]="'Turn it' | text"
      [min]="0"
      [max]="pictures().length - 1"
      [(value)]="side"
    />`,
  styles: `
    .frame {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
    }
    ds-slider {
      display: block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class View360Slider {
  readonly pictures = input.required<readonly Picture[]>();

  protected readonly side = signal(0);
}
