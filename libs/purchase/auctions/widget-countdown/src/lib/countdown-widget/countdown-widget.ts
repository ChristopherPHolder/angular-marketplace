import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Countdown } from '@marketplace/design-system/countdown';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { CountdownOptions, readCountdownOptions } from '../countdown-options';

const DAY = 86_400_000;

/** How long people can still bid. On the last day every second counts. */
@Component({
  selector: 'purchase-countdown-widget',
  imports: [Countdown, DatePipe, TextPipe, WidgetFrame],
  templateUrl: './countdown-widget.html',
  styles: `
    :host {
      display: block;
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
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
  /** While somebody looked at it. */
  protected readonly ended = signal(false);
  private readonly left = computed(() => {
    const end = this.listing.hasValue()
      ? this.listing.value()?.endsAt
      : undefined;
    return end ? Date.parse(end) - Date.now() : 0;
  });
  protected readonly isOver = computed(() => this.ended() || this.left() <= 0);
  protected readonly isSoon = computed(() => this.left() < DAY);
}
