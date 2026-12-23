import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import {
  ParticipantsOnlineOptions,
  readParticipantsOnlineOptions,
} from '../participants-online-options';

/** What the groups are called. */
const PARTICIPANTS_ONLINE_GROUPS: Readonly<Record<string, string>> = {
  leading: 'Highest bid',
  outbid: 'Outbid',
  won: 'Won',
  lost: 'Lost',
  withdrawn: 'Withdrawn',
};

/** How the bids stand right now. */
@Component({
  selector: 'sourcing-participants-online-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (bids.hasValue()) {
      @if (!bids.value().items.length) {
        <ds-empty-state [heading]="'Nobody has bid yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Bids"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (bids.error()) {
      <core-error-message
        message="We couldn’t load the bids"
        (retry)="bids.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((bids.hasValue() && !bids.value().items.length))`,
  },
})
export class ParticipantsOnlineWidget {
  private readonly widget = injectWidget<ParticipantsOnlineOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReverseAuctionsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readParticipantsOnlineOptions(
    this.widget.options,
  );
  protected readonly bids = this.store.bids(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.bids.hasValue()
      ? (this.bids.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(PARTICIPANTS_ONLINE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
