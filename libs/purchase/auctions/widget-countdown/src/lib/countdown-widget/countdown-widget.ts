import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { CountdownOptions, readCountdownOptions } from '../countdown-options';
import { CountdownSkeleton } from '../countdown-skeleton/countdown-skeleton';
import { timeUntil } from '../time-left';

/** How long people can still bid. It never starts again by itself. */
@Component({
  selector: 'purchase-countdown-widget',
  imports: [
    CountdownSkeleton,
    DatePipe,
    EmptyState,
    ErrorMessage,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './countdown-widget.html',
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
    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !listing.value().endsAt))`,
  },
})
export class CountdownWidget {
  private readonly widget = injectWidget<CountdownOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuctionsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readCountdownOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(
      this.listing.hasValue() ? this.listing.value()?.endsAt : undefined,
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
