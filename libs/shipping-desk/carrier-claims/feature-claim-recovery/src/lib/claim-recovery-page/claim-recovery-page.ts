import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CarrierRow } from '@marketplace/entities/carrier/ui';
import { CarrierClaimsStore } from '@marketplace/shipping-desk/carrier-claims/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/carrier-claims',
    label: 'Carrier claims',
    hint: 'Claims filed with carriers.',
  },
  {
    path: 'shipping-desk/carrier-claims/file-a-carrier-claim',
    label: 'File a carrier claim',
    hint: 'Claim before the deadline passes.',
  },
  {
    path: 'shipping-desk/carrier-claims/add-claim-evidence',
    label: 'Add claim evidence',
    hint: 'Pictures and receipts make the difference.',
  },
];

/** How much carriers pay back, and how slowly. */
@Component({
  selector: 'shipping-desk-claim-recovery-page',
  imports: [
    CarrierRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './claim-recovery-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class ClaimRecoveryPage {
  private readonly store = inject(CarrierClaimsStore);

  protected readonly carriers = this.store.carriers(() => REQUEST);
  protected readonly total = computed(() =>
    this.carriers.hasValue() ? this.carriers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Claim recovery',
      description: 'How much carriers pay back, and how slowly.',
      isPrivate: true,
    }));
  }
}
