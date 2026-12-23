import { Component, computed, input } from '@angular/core';
import { OWN_RECORDS, RecordCount } from '@marketplace/account/privacy/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';

const PLACES: Readonly<Record<string, string>> = {
  order: 'orders/history',
  booking: 'purchase/reservations',
  bid: 'purchase/auctions/my-bids',
  claim: 'orders/claims',
};

/** What somebody still owes others, or others owe them, and where to end it. */
@Component({
  selector: 'account-unfinished-list',
  imports: [Link, MarketLink, NumberPipe, TextPipe],
  template: `<ul>
    @for (one of kinds(); track one.kind) {
      <li>
        <a dsLink [coreMarketLink]="one.place">{{ one.label | text }}</a>
        <span>{{ one.count | number }}</span>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class UnfinishedList {
  readonly open = input.required<readonly RecordCount[]>();

  protected readonly kinds = computed(() =>
    this.open().map(({ kind, count }) => ({
      kind,
      count,
      label: OWN_RECORDS.find((one) => one.kind === kind)?.label ?? kind,
      place: PLACES[kind] ?? '',
    })),
  );
}
