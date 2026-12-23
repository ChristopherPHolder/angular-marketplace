import { Component, computed, inject, input, output } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { PriceZone } from '@marketplace/entities/venue-event/model';
import { zoneColor } from '@marketplace/venues/events/util';
import { NumberField } from '@marketplace/venues/halls/ui';
import { PriceDraft } from '@marketplace/venues/price-plans/data-access';

/** Every price: what it is called, what it costs and how many places have it. */
@Component({
  selector: 'venues-zone-list',
  imports: [
    Button,
    FormField,
    Icon,
    Input,
    MoneyPipe,
    NumberField,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './zone-list.html',
  styleUrl: './zone-list.scss',
})
export class ZoneList {
  readonly readonly = input(false);
  /** Asks for the places of a price on the plan. */
  readonly shown = output<string>();

  protected readonly draft = inject(PriceDraft);
  private readonly texts = inject(Texts);
  protected readonly rows = computed(() =>
    this.draft.numbers().map((numbers) => ({
      ...numbers,
      color: zoneColor(numbers.zone),
      fullPrice: { ...numbers.zone.price, amount: numbers.full },
      problem: this.draft
        .problems()
        .find(({ zoneId }) => zoneId === numbers.zone.id)?.text,
      removeLabel: this.texts.text('Remove {name}', {
        name: numbers.zone.name,
      }),
    })),
  );

  protected rename(zone: PriceZone, name: string): void {
    this.draft.change(zone.id, { name }, Date.now());
  }

  protected charge(zone: PriceZone, amount: number): void {
    this.draft.change(
      zone.id,
      { price: { ...zone.price, amount } },
      Date.now(),
    );
  }

  protected reduce(zone: PriceZone, amount: number): void {
    this.draft.change(
      zone.id,
      { reduced: amount ? { ...zone.price, amount } : undefined },
      Date.now(),
    );
  }

  protected include(zone: PriceZone, includes: string): void {
    this.draft.change(zone.id, { includes: includes || undefined }, Date.now());
  }
}
