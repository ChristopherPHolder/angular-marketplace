import { Component, computed, inject, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Meter } from '@marketplace/design-system/meter';
import { ZoneNumbers, zoneColor } from '@marketplace/venues/events/util';

/** Each price, and how many places at that price are left. */
@Component({
  selector: 'venues-zone-sales',
  imports: [Meter, MoneyPipe, NumberPipe, TextPipe],
  template: `
    <ul>
      @for (row of rows(); track row.zone.id) {
        <li>
          <i [style.background]="row.color"></i>
          <strong>{{ row.zone.name }}</strong>
          <span>{{ row.zone.price | money }}</span>
          <ds-meter
            [hideText]="true"
            [label]="row.zone.name"
            [valueText]="row.text"
            [value]="row.places - row.left"
            [max]="row.places || 1"
          />
          <small>{{
            row.left
              ? ('{count} left' | text: { count: (row.left | number) })
              : ('Nothing left' | text)
          }}</small>
        </li>
      }
    </ul>
  `,
  styleUrl: './zone-sales.scss',
})
export class ZoneSales {
  readonly zones = input.required<readonly ZoneNumbers[]>();

  private readonly texts = inject(Texts);
  protected readonly rows = computed(() =>
    this.zones().map((numbers) => ({
      ...numbers,
      color: zoneColor(numbers.zone),
      text: this.texts.text('{count} of {total} left', {
        count: this.texts.number(numbers.left),
        total: this.texts.number(numbers.places),
      }),
    })),
  );
}
