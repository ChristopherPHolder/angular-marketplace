import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFromPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Meter } from '@marketplace/design-system/meter';
import { LISTING_DRAFT } from '@marketplace/entities/listing/model';
import { PhotoTipsOptions, readPhotoTipsOptions } from '../photo-tips-options';

/** In the order buyers look at them. */
const SHOTS: readonly { readonly what: string; readonly how: string }[] = [
  {
    what: 'All of it, from the front',
    how: 'Daylight from the side, nothing else in the picture. This one is on every card.',
  },
  {
    what: 'From behind and from the side',
    how: 'People turn things around in a shop. Do it for them.',
  },
  {
    what: 'The label or the number',
    how: 'Brand, size, model: close enough to read it.',
  },
  {
    what: 'What isn’t perfect',
    how: 'A scratch they saw before is no reason to send it back.',
  },
  {
    what: 'Next to something everybody knows',
    how: 'A chair, a hand, a bottle: then its size is clear.',
  },
  {
    what: 'Where it is used',
    how: 'One photo of real life. It helps people to imagine having it.',
  },
];

/** Beside the photos of the editor: which one to take next. */
@Component({
  selector: 'selling-photo-tips-widget',
  imports: [Meter, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (next().length) {
      <ds-meter
        [label]="'Photos so far' | text"
        [value]="count()"
        [max]="shots"
        [parts]="shots"
        [valueText]="'{count} of {all}' | text: { count: count(), all: shots }"
      />
      <ol [attr.start]="count() + 1">
        @for (shot of next(); track shot.what) {
          <li>
            <strong>{{ shot.what | text }}</strong>
            <p>{{ shot.how | text }}</p>
          </li>
        }
      </ol>
    } @else {
      <p>{{ 'You have all the photos people look for.' | text }}</p>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.375rem/1.3 var(--font-heading);
      text-wrap: balance;
    }
    p {
      color: var(--color-text-muted);
    }
    ol {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding-inline-start: 1.5em;
    }
  `,
})
export class PhotoTipsWidget {
  private readonly widget = injectWidget<PhotoTipsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPhotoTipsOptions(this.widget.options);

  private readonly draft = readFromPage(LISTING_DRAFT);
  protected readonly shots = SHOTS.length;
  protected readonly count = computed(() =>
    Math.min(this.draft()?.pictures.length ?? 0, SHOTS.length),
  );
  protected readonly next = computed(() =>
    SHOTS.slice(this.count(), this.count() + this.options.most),
  );
}
