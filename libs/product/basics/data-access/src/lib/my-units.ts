import { Service, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  Unit,
  UnitSystem,
  convert,
  kindOfUnit,
  toReadable,
  unitSystemOf,
} from '@marketplace/toolkit/units';
import { Amount } from '@marketplace/product/basics/util';
import { rememberedHere } from './remembered-here';

/** What people write, for what the toolkit counts in. */
const WRITTEN: Readonly<Record<string, string>> = {
  m2: 'm²',
  cm2: 'cm²',
  km2: 'km²',
  in2: 'in²',
  ft2: 'ft²',
  mi2: 'mi²',
  m3: 'm³',
  ft3: 'ft³',
};
const UNITS = new Map(
  Object.entries(WRITTEN).map(([unit, written]) => [written, unit]),
);

/** Whether somebody thinks in meters or in feet. The same everywhere in a market. */
@Service()
export class MyUnits {
  private readonly market = inject(MarketStore);
  private readonly chosen = rememberedHere('units', readSystem);

  readonly system = computed(() => this.chosen() ?? this.usual());

  /** What is usual where the market is. */
  private readonly usual = computed((): UnitSystem => {
    const { region } = new Intl.Locale(this.market.configuration().language);
    return unitSystemOf(region ?? '');
  });

  use(system: UnitSystem): void {
    this.chosen.set(system);
  }

  /** The same amount the way they think. Anything that isn't a measure stays. */
  convert(amount: Amount): Amount {
    const unit = unitIn(amount.unit);
    if (!unit || systemOf(unit) === this.system()) return amount;
    const readable = toReadable({ value: amount.value, unit }, this.system());
    // Up to a yard, people say inches.
    const { value, unit: into } =
      readable.unit === 'ft' && Math.abs(readable.value) < 3
        ? convert(readable, 'in')
        : readable;
    const digits = Math.abs(value) < 10 ? 100 : Math.abs(value) < 100 ? 10 : 1;
    return {
      value: Math.round(value * digits) / digits,
      unit: WRITTEN[into] ?? into,
    };
  }
}

const IMPERIAL: readonly Unit[] = [
  ...(['in', 'ft', 'yd', 'mi'] as const),
  ...(['in2', 'ft2', 'ac', 'mi2'] as const),
  ...(['fl oz', 'gal', 'ft3'] as const),
  ...(['oz', 'lb'] as const),
];
const systemOf = (unit: Unit): UnitSystem =>
  IMPERIAL.includes(unit) ? 'imperial' : 'metric';

/** The unit of a measure, or nothing for `dB` and `%`. */
export function unitIn(written: string | undefined): Unit | undefined {
  if (!written) return undefined;
  const unit = (UNITS.get(written) ?? written) as Unit;
  try {
    kindOfUnit(unit);
    return unit;
  } catch {
    return undefined;
  }
}

const readSystem = (stored: unknown): UnitSystem | undefined =>
  stored === 'metric' || stored === 'imperial' ? stored : undefined;
