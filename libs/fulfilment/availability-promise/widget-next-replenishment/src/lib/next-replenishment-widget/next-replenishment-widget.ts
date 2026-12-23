import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderTitlePipe } from '@marketplace/entities/order/ui';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import {
  NextReplenishmentOptions,
  readNextReplenishmentOptions,
} from '../next-replenishment-options';
import { timeUntil } from '../time-left';

/** Time until the next promised date. */
@Component({
  selector: 'fulfilment-next-replenishment-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    OrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './next-replenishment-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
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
    .name {
      margin: 0 0 calc(var(--space) * 3);
      font-weight: 600;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !next()))`,
  },
})
export class NextReplenishmentWidget {
  private readonly widget = injectWidget<NextReplenishmentOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityPromiseStore);
  protected readonly options = readNextReplenishmentOptions(
    this.widget.options,
  );
  protected readonly orders = this.store.orders(() => ({
    sort: 'expectedAt',
    filters: { status: 'paid' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.orders.hasValue() ? (this.orders.value()?.items ?? []) : []).find(
      (one) => Date.parse(one.expectedAt ?? '') > Date.now(),
    ),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.expectedAt, this.now()),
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
