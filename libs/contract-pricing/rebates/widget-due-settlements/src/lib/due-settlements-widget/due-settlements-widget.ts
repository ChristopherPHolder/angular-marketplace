import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RebatesStore } from '@marketplace/contract-pricing/rebates/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PayoutTitlePipe } from '@marketplace/entities/payout/ui';
import {
  DueSettlementsOptions,
  readDueSettlementsOptions,
} from '../due-settlements-options';
import { timeUntil } from '../time-left';

/** The time until the next rebate is paid. */
@Component({
  selector: 'contract-pricing-due-settlements-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './due-settlements-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payouts.hasValue() && !next()))`,
  },
})
export class DueSettlementsWidget {
  private readonly widget = injectWidget<DueSettlementsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RebatesStore);
  protected readonly options = readDueSettlementsOptions(this.widget.options);
  protected readonly payouts = this.store.payouts(() => ({
    sort: 'arrivesAt',
    filters: { status: 'scheduled' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.payouts.hasValue() ? (this.payouts.value()?.items ?? []) : []).find(
      (one) => Date.parse(one.arrivesAt ?? '') > Date.now(),
    ),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.arrivesAt, this.now()),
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
