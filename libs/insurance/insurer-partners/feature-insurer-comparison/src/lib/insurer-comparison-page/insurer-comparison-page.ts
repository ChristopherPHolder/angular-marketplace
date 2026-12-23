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
import { ContractRow } from '@marketplace/entities/contract/ui';
import { InsurerPartnersStore } from '@marketplace/insurance/insurer-partners/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/insurer-partners',
    label: 'Insurers',
    hint: 'Insurers we place covers with.',
  },
  {
    path: 'insurance/insurer-partners/add-an-insurer',
    label: 'Add an insurer',
    hint: 'More carriers, better prices.',
  },
  {
    path: 'insurance/insurer-partners/agree-a-commission',
    label: 'Agree a commission',
    hint: 'Put the agreed share in writing.',
  },
];

/** Price, claims paid and speed side by side. */
@Component({
  selector: 'insurance-insurer-comparison-page',
  imports: [
    ContractRow,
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
  templateUrl: './insurer-comparison-page.html',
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
export class InsurerComparisonPage {
  private readonly store = inject(InsurerPartnersStore);

  protected readonly contracts = this.store.contracts(() => REQUEST);
  protected readonly total = computed(() =>
    this.contracts.hasValue() ? this.contracts.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Insurer comparison',
      description: 'Price, claims paid and speed side by side.',
      isPrivate: true,
    }));
  }
}
