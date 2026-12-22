import { Component, computed, inject } from '@angular/core';
import { RadarChart } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { shareBetween } from '@marketplace/product/basics/util';
import { PROFILE } from '../profile-options';

/** A wheel needs three directions before it has a shape. */
const LEAST_FOR_A_WHEEL = 3;

/** Several sides of a character, each a little or a lot, seen together. */
@Component({
  selector: 'product-profile-widget',
  imports: [Frame, RadarChart, TextPipe],
  templateUrl: './profile-widget.html',
  styleUrl: './profile-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class ProfileWidget {
  private readonly widget = injectWidget();
  private readonly texts = inject(Texts);
  protected readonly options = PROFILE.read(this.widget.options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.points().length > 0,
  );

  protected readonly points = computed(() =>
    this.options.points.flatMap(({ field, name, opposite, usual }) => {
      const value = this.listing.amount(field)?.value;
      const label = name || this.listing.field(field)?.label;
      if (value === undefined || !label) return [];
      return [
        {
          field,
          value,
          opposite,
          usual,
          name: this.texts.text(label),
          percent: this.percentOf(value),
          usualPercent: usual ? this.percentOf(usual) : undefined,
        },
      ];
    }),
  );
  protected readonly isWheel = computed(
    () =>
      this.widget.design !== 'bars' &&
      this.points().length >= LEAST_FOR_A_WHEEL,
  );
  protected readonly hasUsual = computed(() =>
    this.points().some(({ usual }) => usual),
  );
  protected readonly names = computed(() =>
    this.points().map(({ name }) => name),
  );
  protected readonly series = computed(() => [
    {
      name: this.texts.text('This listing'),
      values: this.points().map(({ value }) => value),
    },
    ...(this.hasUsual()
      ? [
          {
            name: this.texts.text('Usual'),
            values: this.points().map(({ usual }) => usual || null),
          },
        ]
      : []),
  ]);
  /** The two it has most of, for everybody who doesn't read charts. */
  protected readonly strongest = computed(() =>
    [...this.points()]
      .filter(({ percent }) => percent >= 50)
      .sort((a, b) => b.value - a.value)
      .slice(0, 2)
      .map(({ name }) => name)
      .join(', '),
  );

  private percentOf(value: number): number {
    return Math.round(shareBetween(value, 0, this.options.most) * 100);
  }
}
