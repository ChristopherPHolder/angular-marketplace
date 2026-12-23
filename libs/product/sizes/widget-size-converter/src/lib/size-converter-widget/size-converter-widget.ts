import { Component, computed, inject, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Frame } from '@marketplace/product/basics/ui';
import { MySizes, injectSizes } from '@marketplace/product/sizes/data-access';
import { cellIn } from '@marketplace/product/sizes/util';
import { SIZE_CONVERTER } from '../size-converter-options';

/** One size, in every other way people say it. */
@Component({
  selector: 'product-size-converter-widget',
  imports: [Button, FormField, Frame, Select, TextPipe],
  templateUrl: './size-converter-widget.html',
  styleUrl: './size-converter-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class SizeConverterWidget {
  private readonly my = inject(MySizes);
  protected readonly options = SIZE_CONVERTER.read(injectWidget().options);
  protected readonly sizes = injectSizes(
    this.options,
    ({ systems }) => systems.length > 1,
  );
  protected readonly listing = this.sizes.listing;

  protected readonly systems = computed(() =>
    (this.sizes.chart()?.systems ?? []).map(({ name, label }) => ({
      value: name,
      label,
    })),
  );
  /** How they say it at home. The first way, until they pick another. */
  protected readonly system = linkedSignal(
    () => this.systems().at(0)?.value ?? '',
  );
  /** Whichever is theirs, or that of the listing. */
  private readonly start = computed(() => {
    const rows = this.sizes.chart()?.rows ?? [];
    const wanted = this.sizes.mine()?.name ?? this.sizes.own();
    return (rows.find(({ name }) => name === wanted) ?? rows.at(0))?.name ?? '';
  });
  /** By the name of its row, so it stays when they switch the system. */
  protected readonly size = linkedSignal(() => this.start());
  protected readonly choices = computed(() =>
    (this.sizes.chart()?.rows ?? []).flatMap(({ name, cells }) => {
      const label = cells[this.system()];
      return label ? [{ value: name, label }] : [];
    }),
  );
  protected readonly others = computed(() => {
    const chart = this.sizes.chart();
    const row = chart?.rows.find(({ name }) => name === this.size());
    if (!chart || !row) return [];
    return [
      ...chart.systems.filter(({ name }) => name !== this.system()),
      ...chart.measures,
    ].flatMap(({ name, label, unit }) => {
      const cell = row.cells[name];
      if (!cell) return [];
      const isMeasure = chart.measures.some((one) => one.name === name);
      return [
        {
          name,
          label,
          text: isMeasure
            ? `${cellIn(cell, unit, this.my.unit())} ${this.my.unit()}`
            : cell,
        },
      ];
    });
  });
  protected readonly isUsual = computed(() => {
    const mine = this.sizes.mine();
    return mine?.from === 'said' && mine.name === this.size();
  });
}
