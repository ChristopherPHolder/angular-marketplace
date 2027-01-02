import { Component, computed, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { metersOf } from '../meters-of';

/** How tall people are, in meters. */
const PERSON = 1.7;
/** Nothing is drawn larger than something this many people long. */
const LEAST = 5;

/** How long it is, drawn beside a person: a number alone says little. */
@Component({
  selector: 'listing-key-facts-to-scale',
  imports: [Field, TextPipe],
  template: `<figure
    [style.--long]="long()"
    [style.--person]="PERSON"
    [style.--across]="across()"
  >
    <figcaption>
      <h2>{{ title() | text }}</h2>
      <core-field
        surface="table-cell"
        [attribute]="fact().attribute"
        [value]="fact().value"
      />
    </figcaption>
    <div class="stage">
      <img class="thing" alt="" loading="lazy" [src]="drawing()" />
      <svg viewBox="0 0 10 30" aria-hidden="true">
        <circle cx="5" cy="3.4" r="3" />
        <path d="M1 8h8v10H7.6v12H2.4V18H1Z" />
      </svg>
    </div>
  </figure>`,
  styleUrl: './key-facts-to-scale.scss',
})
export class KeyFactsToScale {
  readonly title = input.required<string>();
  /** The one that is a length. */
  readonly fact = input.required<AttributeWithValue>();
  readonly drawing = input.required<string>();

  protected readonly PERSON = PERSON;
  protected readonly long = computed(() => metersOf(this.fact()) ?? 0);
  /** What the width of the picture stands for. */
  protected readonly across = computed(
    () => Math.max(this.long(), PERSON * LEAST) + PERSON * 1.5,
  );
}
