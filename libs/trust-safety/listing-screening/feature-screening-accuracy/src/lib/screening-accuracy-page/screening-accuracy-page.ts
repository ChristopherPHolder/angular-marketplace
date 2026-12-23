import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { ListingScreeningStore } from '@marketplace/trust-safety/listing-screening/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'Live' },
  { status: 'reserved', label: 'Reserved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/listing-screening',
    label: 'Screened listings',
    hint: 'What the rules caught and what a person still checks.',
  },
  {
    path: 'trust-safety/listing-screening/write-a-screening-rule',
    label: 'Write a screening rule',
    hint: 'Describe what to catch and what to do with it.',
  },
  {
    path: 'trust-safety/listing-screening/add-a-banned-term',
    label: 'Add a banned term',
    hint: 'Some words should never appear in a listing.',
  },
];

/** How often the rules are right and where they annoy honest sellers. */
@Component({
  selector: 'trust-safety-screening-accuracy-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingRow,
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
  templateUrl: './screening-accuracy-page.html',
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
export class ScreeningAccuracyPage {
  private readonly store = inject(ListingScreeningStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    live: this.store.count({ status: 'live' }),
    reserved: this.store.count({ status: 'reserved' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Screening accuracy',
      description:
        'How often the rules are right and where they annoy honest sellers.',
      isPrivate: true,
    }));
  }
}
