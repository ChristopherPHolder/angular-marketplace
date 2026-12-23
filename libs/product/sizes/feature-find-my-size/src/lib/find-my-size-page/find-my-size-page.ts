import { Component, computed, inject } from '@angular/core';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { MySizes } from '@marketplace/product/sizes/data-access';
import { MeasureFields, UnitSwitch } from '@marketplace/product/sizes/ui';
import { findSize } from '@marketplace/product/sizes/util';

/**
 * One measure after the other, with how to take it, until a size comes out.
 * The step is in the address, so the back button goes one measure back.
 */
@Component({
  selector: 'product-find-my-size-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    MarketLink,
    MeasureFields,
    PageLayout,
    Slot,
    TextPipe,
    UnitSwitch,
  ],
  templateUrl: './find-my-size-page.html',
  styleUrl: './find-my-size-page.scss',
})
export class FindMySizePage {
  private readonly texts = inject(Texts);
  protected readonly my = inject(MySizes);
  /** What for, how far they are, and the listing they came from. */
  protected readonly asked = injectAddressValues(() => ({
    kind: '',
    step: '1',
    for: '',
  }));

  protected readonly kinds = this.my.kinds;
  protected readonly kind = computed(() => {
    const kinds = this.kinds();
    return kinds.length === 1
      ? kinds[0]
      : kinds.find(({ type }) => type === this.asked.values().kind);
  });
  protected readonly measures = computed(
    () => this.kind()?.chart.measures ?? [],
  );
  /** Counted from 0. After the last measure comes the answer. */
  protected readonly step = computed(() => {
    const step = Math.trunc(Number(this.asked.values().step)) - 1;
    return Math.min(Math.max(step || 0, 0), this.measures().length);
  });
  protected readonly measure = computed(() =>
    this.measures().slice(this.step(), this.step() + 1),
  );
  protected readonly answer = computed(() => {
    const kind = this.kind();
    const found = kind && findSize(kind.chart, this.my.measures());
    if (!found) return undefined;
    if (found.is === 'found') {
      const { row, next } = found;
      return {
        tone: 'success' as const,
        text: this.texts.text('Take size {size}', { size: row.name }),
        note:
          next &&
          this.texts.text('You are close to {size}. Try both if you can', {
            size: next.name,
          }),
        others: kind.chart.systems
          .slice(1)
          .flatMap(({ name, label }) =>
            row.cells[name] ? [{ label, text: row.cells[name] }] : [],
          ),
      };
    }
    return {
      tone: 'warning' as const,
      text:
        found.is === 'too-large'
          ? this.texts.text('Even the largest size is too small for you')
          : this.texts.text('Even the smallest size is too big for you'),
      others: [],
    };
  });

  constructor() {
    describePage(() => ({ title: this.texts.text('Find my size') }));
  }

  protected go(step: number): void {
    this.asked.change({ step: String(step + 1) });
  }
}
