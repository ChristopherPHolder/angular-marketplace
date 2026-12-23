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
import { CoverRow } from '@marketplace/entities/cover/ui';
import { ClaimsHandlingStore } from '@marketplace/insurance/claims-handling/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/claims-handling',
    label: 'Cover claims',
    hint: 'Claims by state and age.',
  },
  {
    path: 'insurance/claims-handling/report-a-loss',
    label: 'Report a loss',
    hint: 'Tell us what happened while it is fresh.',
  },
  {
    path: 'insurance/claims-handling/record-a-settlement',
    label: 'Record a settlement',
    hint: 'Close a claim with what was agreed.',
  },
];

/** Claims at each stage, and the money in them. */
@Component({
  selector: 'insurance-claim-pipeline-page',
  imports: [
    CoverRow,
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
  templateUrl: './claim-pipeline-page.html',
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
export class ClaimPipelinePage {
  private readonly store = inject(ClaimsHandlingStore);

  protected readonly covers = this.store.covers(() => REQUEST);
  protected readonly total = computed(() =>
    this.covers.hasValue() ? this.covers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Claim pipeline',
      description: 'Claims at each stage, and the money in them.',
      isPrivate: true,
    }));
  }
}
