import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { DealsStore } from '@marketplace/discovery/deals/data-access';
import {
  DealCountdownOptions,
  readDealCountdownOptions,
} from '../deal-countdown-options';
import { timeUntil } from '../time-left';

/**
 * How long the prices of a promotion last. It never starts again by itself.
 */
@Component({
  selector: 'discovery-deal-countdown-widget',
  imports: [Link, MarketLink, NumberPipe, TextPipe, WidgetFrame],
  templateUrl: './deal-countdown-widget.html',
  styles: `
    :host {
      display: block;
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
    }
    strong {
      display: block;
      margin-block-end: calc(var(--space) * 3);
    }
    .boxes {
      display: flex;
      gap: calc(var(--space) * 3);
    }
    .boxes span {
      display: grid;
      justify-items: center;
      min-inline-size: 4.5rem;
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: inset 0 0 0 1px var(--color-border);
      font-size: 0.8125rem;
    }
    .boxes b {
      font: 700 1.75rem / 1.1 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DealCountdownWidget {
  private readonly widget = injectWidget<DealCountdownOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DealsStore);
  protected readonly options = readDealCountdownOptions(this.widget.options);
  protected readonly promotions = this.store.promotions(() => ({
    sort: 'endsAt',
    filters: { status: 'active' },
    pageSize: 1,
  }));
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(
      this.promotions.hasValue()
        ? this.promotions.value()?.items[0]?.endsAt
        : undefined,
      this.now(),
    ),
  );

  constructor() {
    const destroyed = inject(DestroyRef);
    // Only in the browser: the server has nobody to show a clock to.
    afterNextRender(() => {
      const timer = setInterval(() => this.now.set(Date.now()), 20_000);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }
}
