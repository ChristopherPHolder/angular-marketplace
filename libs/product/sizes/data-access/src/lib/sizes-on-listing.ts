import { Signal, computed, inject } from '@angular/core';
import {
  OnListing,
  injectListing,
} from '@marketplace/product/basics/data-access';
import { WhenEmpty } from '@marketplace/product/basics/util';
import { SizeChart, chartOf } from '@marketplace/product/sizes/util';
import { MySize, MySizes } from './my-sizes';

/** The sizes a listing comes in, and which one is for whoever looks at it. */
export interface SizesOnListing {
  readonly listing: OnListing;
  readonly chart: Signal<SizeChart | undefined>;
  readonly mine: Signal<MySize | undefined>;
  /** The size of this one, as its row is called. */
  readonly own: Signal<string | undefined>;
  /** What they usually take of this kind, from now on. */
  say(size: string | undefined): void;
}

/**
 * For a widget about sizes: `readonly sizes = injectSizes(this.options);`
 *
 * @param isEnough whether these sizes say what the widget shows
 */
export function injectSizes(
  {
    field,
    size = '',
    whenEmpty,
  }: {
    readonly field: string;
    readonly size?: string;
    readonly whenEmpty: WhenEmpty;
  },
  isEnough: (chart: SizeChart) => boolean = () => true,
): SizesOnListing {
  const sizes = inject(MySizes);
  const listing = injectListing(whenEmpty, () => {
    const known = chart();
    return known !== undefined && isEnough(known);
  });
  const chart = computed(() =>
    chartOf(listing.field(field), listing.values()[field]),
  );
  const type = () => listing.listing()?.type ?? '';
  return {
    listing,
    chart,
    mine: computed(() => {
      const known = chart();
      return known && sizes.sizeOf(type(), known);
    }),
    own: computed(
      () => listing.texts(size)[0] ?? listing.amount(size)?.value.toString(),
    ),
    say: (usual) => sizes.say(type(), usual),
  };
}
