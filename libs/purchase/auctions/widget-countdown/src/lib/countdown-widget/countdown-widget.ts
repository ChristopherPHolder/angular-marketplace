import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { CountdownOptions, readCountdownOptions } from '../countdown-options';
import { timeUntil } from '../time-left';

/** How long people can still bid. It never starts again by itself. */
@Component({
  selector: 'purchase-countdown-widget',
  imports: [DatePipe, NumberPipe, TextPipe, WidgetFrame],
  templateUrl: './countdown-widget.html',
  styles: `
    :host {
      display: block;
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
