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
import { SubscriptionTitlePipe } from '@marketplace/entities/subscription/ui';
import { DeliverySchedulesStore } from '@marketplace/recurring/delivery-schedules/data-access';
import { NextBoxesOptions, readNextBoxesOptions } from '../next-boxes-options';
import { timeUntil } from '../time-left';

/** The time until the next box leaves. */
@Component({
  selector: 'recurring-next-boxes-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './next-boxes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !next()))`,
  },
})
export class NextBoxesWidget {
  private readonly widget = injectWidget<NextBoxesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliverySchedulesStore);
  protected readonly options = readNextBoxesOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({
    sort: 'nextAt',
    filters: { status: 'active' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.subscriptions.hasValue()
      ? (this.subscriptions.value()?.items ?? [])
      : []
    ).find((one) => Date.parse(one.nextAt ?? '') > Date.now()),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.nextAt, this.now()),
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
