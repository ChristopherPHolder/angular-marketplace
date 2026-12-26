import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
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
import { Permissions } from '@marketplace/core/permissions/util';
import { RecordTable, TableCell } from '@marketplace/core/tables/ui';
import { ListFilter, TableColumn } from '@marketplace/core/tables/util';
import { Badge } from '@marketplace/design-system/badge';
import { Link } from '@marketplace/design-system/link';
import {
  Claim,
  CLAIM_KIND,
  CLAIM_REASON_OPTIONS,
  isClaimUrgent,
} from '@marketplace/entities/claim/model';
import { DisputesStore } from '@marketplace/operations/disputes/data-access';

const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Whose turn',
    isMain: true,
    options: [
      { value: 'escalated', label: 'Ours' },
      { value: 'open,waiting-for-seller', label: 'The seller’s' },
      { value: 'waiting-for-buyer', label: 'The buyer’s' },
      { value: 'decided,withdrawn', label: 'Done' },
    ],
  },
  { name: 'reason', label: 'Because of', options: CLAIM_REASON_OPTIONS },
  { name: 'answerBy', label: 'Answer by', range: 'date' },
];

const COLUMNS: readonly TableColumn<Claim>[] = [
  { key: 'subject', label: 'What', value: ({ subject }) => subject },
  { key: 'openedByName', label: 'Buyer', value: (one) => one.openedByName },
  {
    key: 'amount',
    label: 'Amount',
    value: ({ amount }) => amount.amount,
    align: 'end',
    isSortable: true,
  },
  {
    key: 'answerBy',
    label: 'Answer by',
    value: ({ answerBy }) => answerBy,
    isSortable: true,
  },
  { key: 'status', label: 'Status', value: ({ status }) => status },
];

/** All claims of the market. What has to be answered first comes first. */
@Component({
  selector: 'operations-disputes-page',
  imports: [
    Badge,
    ChoicePipe,
    DatePipe,
    KindLabel,
    Link,
    MarketLink,
    MoneyPipe,
    PageHeading,
    PageLayout,
    RecordTable,
    Slot,
    TableCell,
    TextPipe,
  ],
  templateUrl: './disputes-page.html',
  styleUrl: './disputes-page.scss',
})
export class DisputesPage {
  protected readonly claimKind = CLAIM_KIND;
  private readonly store = inject(DisputesStore);
  private readonly permissions = inject(Permissions);

  protected readonly fields = FILTERS;
  protected readonly columns = COLUMNS;
  protected readonly reasons = CLAIM_REASON_OPTIONS;
  protected readonly address = injectListAddress({
    sort: 'answerBy',
    filters: ['status', 'reason', 'answerBy'],
  });
  protected readonly claims = keepShowing(
    this.store.list(() => this.address.request()),
  );
  protected readonly rows = computed(() =>
    this.claims.hasValue() ? this.claims.value().items : [],
  );
  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.disputes.manage'),
  );

  protected readonly idOf = ({ id }: Claim): string => id;
  protected readonly isUrgent = (claim: Claim): boolean => isClaimUrgent(claim);
}
