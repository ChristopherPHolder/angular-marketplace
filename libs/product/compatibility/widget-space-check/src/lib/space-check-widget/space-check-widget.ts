import { Component, computed, inject } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  MyUnits,
  injectListing,
  rememberedHere,
  unitIn,
} from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { Amount, roughly, toNumber } from '@marketplace/product/basics/util';
import { convert } from '@marketplace/toolkit/units';
import { FitIn, Size, fitInto, fitThrough } from '../fit-in';
import { SPACE_CHECK } from '../space-check-options';

type Side = keyof Size;
type Measured = Readonly<Partial<Record<Side, number>>>;

const LABELS: Readonly<Record<Side, string>> = {
  width: 'Width',
  height: 'Height',
  depth: 'Depth',
};
const TIGHT: Readonly<Record<Side, string>> = {
  width: 'It is {amount} too wide',
  height: 'It is {amount} too high',
  depth: 'It is {amount} too deep',
};

/**
 * Compares its size with a space somebody measured, turned in every way it may
 * be, and draws both. What they measured counts for the next listing too.
 */
@Component({
  selector: 'product-space-check-widget',
  imports: [Alert, AmountPipe, FormField, Frame, Input, TextPipe],
  templateUrl: './space-check-widget.html',
  styleUrl: './space-check-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class SpaceCheckWidget {
  private readonly texts = inject(Texts);
  private readonly units = inject(MyUnits);
  protected readonly options = SPACE_CHECK.read(injectWidget().options);
  protected readonly listing = injectListing(this.options.whenEmpty, () =>
    Boolean(this.size()),
  );
  /** In centimeters, by what was measured. */
  private readonly measured = rememberedHere(
    `space-${this.options.place}`,
    readMeasured,
  );

  protected readonly unit = computed(() =>
    this.units.system() === 'metric' ? 'cm' : 'in',
  );
  private readonly sides: readonly Side[] =
    this.options.goes === 'into'
      ? ['width', 'height', 'depth']
      : ['width', 'height'];
  protected readonly inputs = computed(() =>
    this.sides.map((side) => ({
      side,
      label: LABELS[side],
      value: this.show(this.measured()[side]),
    })),
  );
  protected readonly size = computed((): Size | undefined => {
    const all = this.listing.values()[this.options.field];
    const [width, height, depth] = (['width', 'height', 'depth'] as const).map(
      (side) =>
        this.inCentimeters(this.listing.amount(this.options[side])) ??
        this.inCentimeters(sideOf(all, side)),
    );
    return width && height && depth ? { width, height, depth } : undefined;
  });

  private readonly fit = computed((): FitIn | undefined => {
    const size = this.size();
    const { width, height, depth } = this.measured();
    if (!size || !width || !height) return undefined;
    if (this.options.goes === 'through') {
      return fitThrough(size, { width, height }, this.options);
    }
    return depth
      ? fitInto(size, { width, height, depth }, this.options)
      : undefined;
  });
  protected readonly answer = computed(() => {
    const fit = this.fit();
    if (!fit) return undefined;
    const amount = this.write(Math.abs(fit.left));
    if (fit.left < 0) {
      return {
        tone: 'danger' as const,
        text: this.texts.text(TIGHT[fit.tightest], { amount }),
      };
    }
    return {
      // A hand's width is nothing once somebody measures again.
      tone: fit.left < 2 ? ('warning' as const) : ('success' as const),
      text: this.texts.text('It fits, with {amount} to spare', { amount }),
      isTurned: fit.isTurned,
    };
  });
  /** Both seen from the front, on the same ground. */
  protected readonly drawing = computed(() => {
    const fit = this.fit();
    const { width = 0, height = 0 } = this.measured();
    if (!fit) return undefined;
    const [wide, high] = [
      Math.max(width, fit.as.width),
      Math.max(height, fit.as.height),
    ];
    const edge = Math.max(wide, high) * 0.02;
    return {
      viewBox: `${-edge} ${-edge} ${wide + 2 * edge} ${high + 2 * edge}`,
      space: { x: (wide - width) / 2, y: high - height, width, height },
      thing: {
        x: (wide - fit.as.width) / 2,
        y: high - fit.as.height,
        ...fit.as,
      },
    };
  });

  protected measure(side: Side, written: string): void {
    const value = toNumber(written.replace(',', '.'));
    const measured =
      value && value > 0
        ? convert({ value, unit: this.unit() }, 'cm').value
        : undefined;
    this.measured.set({ ...this.measured(), [side]: measured });
  }

  protected show(centimeters: number | undefined): string {
    return centimeters === undefined
      ? ''
      : String(
          roughly(
            convert({ value: centimeters, unit: 'cm' }, this.unit()).value,
          ),
        );
  }

  private write(centimeters: number): string {
    return this.texts.amount(Number(this.show(centimeters)), this.unit());
  }

  /** Without a unit, furniture and boxes are in centimeters. */
  private inCentimeters(amount: Amount | undefined): number | undefined {
    if (!amount) return undefined;
    const unit = unitIn(amount.unit) ?? 'cm';
    return convert({ value: amount.value, unit }, 'cm').value;
  }
}

/** `{ width: 60, height: 185, depth: 65, unit: 'cm' }` */
function sideOf(all: unknown, side: Side): Amount | undefined {
  const { [side]: value, unit } = Object(all) as Record<string, unknown>;
  if (typeof value !== 'number') return undefined;
  return typeof unit === 'string' ? { value, unit } : { value };
}

function readMeasured(stored: unknown): Measured {
  const sides = Object(stored) as Record<string, unknown>;
  return Object.fromEntries(
    Object.keys(LABELS).flatMap((side) => {
      const value = sides[side];
      return typeof value === 'number' && value > 0 ? [[side, value]] : [];
    }),
  );
}
