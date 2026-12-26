import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CLAIM_KIND,
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  whoseTurn,
} from '@marketplace/entities/claim/model';
import { Due, StageTab, StageTabs } from '@marketplace/selling/parts/ui';
import { ReturnsReceivedStore } from '@marketplace/selling/returns-received/data-access';
import {
  CLAIM_STAGES,
  claimStatusesOf,
} from '@marketplace/selling/returns-received/util';

const FILTERS: readonly ListFilter[] = [
  { name: 'reason', label: 'What is wrong', options: CLAIM_REASON_OPTIONS },
];

/** Everything that went wrong. On each page first what the seller has to answer, the one that waits the longest at the top. */
@Component({
  selector: 'selling-returns-to-handle-page',
  imports: [
    ChoicePipe,
    DatePipe,
    Due,
    ErrorMessage,
    Icon,
    KindLabel,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PageHeading,
    PageLayout,
    Slot,
    StageTabs,
    TextPipe,
  ],
  templateUrl: './returns-to-handle-page.html',
  styleUrl: './returns-to-handle-page.scss',
})
export class ReturnsToHandlePage {
  protected readonly claimKind = CLAIM_KIND;
  private readonly store = inject(ReturnsReceivedStore);

  protected readonly address = injectListAddress({
    sort: 'answerBy',
    filters: ['stage', 'reason'],
  });
  protected readonly list = this.store.list(() => {
    const { filters: { stage, ...others } = {}, ...asked } =
      this.address.request();
    const status = claimStatusesOf(stage);
    return { ...asked, filters: { ...others, ...(status && { status }) } };
  });
  protected readonly rows = computed(() =>
    (this.list.hasValue() ? this.list.value().items : [])
      .map((claim) => ({ claim, isMine: whoseTurn(claim) === 'seller' }))
      .sort((one, other) => Number(other.isMine) - Number(one.isMine)),
  );
  protected readonly tabs: readonly StageTab[] = CLAIM_STAGES.map(
    ({ name, label, statuses }) => ({
      value: name,
      label,
      count: this.store.count({ status: statuses.join() }),
    }),
  );
  protected readonly fields = FILTERS;
  protected readonly reasons = CLAIM_REASON_OPTIONS;
  protected readonly wishes = CLAIM_WISH_OPTIONS;

  constructor() {
    describePage(() => ({ title: 'Returns to handle', isPrivate: true }));
  }
}
