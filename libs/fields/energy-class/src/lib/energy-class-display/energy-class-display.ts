import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { classesOf, readEnergyClass } from '../energy-class';
import { EnergyLetter } from '../energy-letter/energy-letter';

/** On the page of a listing, as on the label: the whole scale, and where this one is. */
@Component({
  selector: 'field-energy-class-display',
  imports: [EnergyLetter, TextPipe],
  template: `
    @if (value(); as own) {
      <div
        role="img"
        [attr.aria-label]="
          'Energy class {own}, on a scale from {best} to {worst}'
            | text: { own, best: scale()[0], worst: scale().at(-1)! }
        "
      >
        @for (letter of scale(); track letter) {
          <field-energy-letter
            [class.own]="letter === own"
            [style.inline-size.em]="3 + $index * 0.8"
            [letter]="letter"
            [scale]="scale()"
          />
        }
      </div>
    }
  `,
  styles: `
    div {
      display: grid;
      justify-items: start;
      gap: 2px;
      font-size: 0.875em;
    }
    field-energy-letter:not(.own) {
      opacity: 0.55;
    }
    .own {
      font-size: 1.5em;
    }
  `,
})
export class EnergyClassDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEnergyClass,
  });

  /** A class the scale doesn't have still belongs on the label. */
  protected readonly scale = computed(() => {
    const classes = classesOf(this.attribute());
    const own = this.value();
    return own && !classes.includes(own) ? [own, ...classes] : classes;
  });
}
