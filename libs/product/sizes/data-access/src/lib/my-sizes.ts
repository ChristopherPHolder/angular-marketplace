import { Service, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  MyUnits,
  rememberedHere,
} from '@marketplace/product/basics/data-access';
import {
  SizeChart,
  findSize,
  readMeasures,
  sizesIn,
} from '@marketplace/product/sizes/util';

/** The size somebody takes, and how we know. */
export interface MySize {
  readonly name: string;
  readonly from: 'said' | 'measured';
}

/** How big somebody is, and what they usually take. Kept in their browser. */
@Service()
export class MySizes {
  private readonly market = inject(MarketStore);
  private readonly units = inject(MyUnits);
  /** In centimeters, by what was measured. */
  private readonly kept = rememberedHere('measures', readMeasures);
  private readonly said = rememberedHere('usual-sizes', readSizes);

  readonly measures = computed(() => this.kept());
  readonly unit = computed(() =>
    this.units.system() === 'metric' ? ('cm' as const) : ('in' as const),
  );
  /** The kinds of listing here that come in sizes. */
  readonly kinds = computed(() => sizesIn(this.market.configuration().catalog));

  useUnit(unit: 'cm' | 'in'): void {
    this.units.use(unit === 'cm' ? 'metric' : 'imperial');
  }

  /** In centimeters. Without a value it is forgotten. */
  measure({ name, value }: { readonly name: string; readonly value?: number }) {
    const { [name]: _, ...others } = this.kept();
    this.kept.set(value ? { ...others, [name]: value } : others);
  }

  /** What they usually take of this kind, or nothing again. */
  say(type: string, size: string | undefined): void {
    const { [type]: _, ...others } = this.said();
    this.said.set(size ? { ...others, [type]: size } : others);
  }

  /** What they said counts more than what a tape says. */
  sizeOf(type: string, chart: SizeChart): MySize | undefined {
    const said = this.said()[type];
    if (chart.rows.some(({ name }) => name === said)) {
      return { name: said, from: 'said' };
    }
    const found = findSize(chart, this.kept());
    return found?.is === 'found'
      ? { name: found.row.name, from: 'measured' }
      : undefined;
  }
}

const readSizes = (stored: unknown): Readonly<Record<string, string>> =>
  Object.fromEntries(
    Object.entries(Object(stored)).filter(
      (one): one is [string, string] => typeof one[1] === 'string',
    ),
  );
