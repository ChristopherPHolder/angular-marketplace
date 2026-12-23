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
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/fraud-screening',
    label: 'Suspicious claims',
    hint: 'What the signals picked out.',
  },
  {
    path: 'insurance/fraud-screening/investigate-a-claim',
    label: 'Investigate a claim',
    hint: 'Check the facts before anybody is accused.',
  },
  {
    path: 'insurance/fraud-screening/tune-a-signal',
    label: 'Tune a signal',
    hint: 'Fewer false alarms, more real finds.',
  },
];

/** Which signals catch something and which only cry wolf. */
@Component({
  selector: 'insurance-fraud-signals-page',
  imports: [
    ClaimRow,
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
  templateUrl: './fraud-signals-page.html',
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
export class FraudSignalsPage {
  private readonly store = inject(FraudScreeningStore);

  protected readonly claims = this.store.claims(() => REQUEST);
  protected readonly total = computed(() =>
    this.claims.hasValue() ? this.claims.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Fraud signals',
      description: 'Which signals catch something and which only cry wolf.',
      isPrivate: true,
    }));
  }
}
