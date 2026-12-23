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
import { CounterfeitsStore } from '@marketplace/trust-safety/counterfeits/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'Live' },
  { status: 'reserved', label: 'Reserved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'trust-safety/counterfeits',
    label: 'Counterfeit reports',
    hint: 'Listings suspected of being fake.',
  },
  {
    path: 'trust-safety/counterfeits/report-a-fake',
    label: 'Report a fake',
    hint: 'Point us to the copy and say how you can tell.',
  },
  {
    path: 'trust-safety/counterfeits/submit-rights-proof',
    label: 'Submit rights proof',
    hint: 'Register once, and your later reports go faster.',
  },
];

/** Which brands are copied most and how fast fakes come down. */
@Component({
  selector: 'trust-safety-brand-protection-page',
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
  templateUrl: './brand-protection-page.html',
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
export class BrandProtectionPage {
  private readonly store = inject(CounterfeitsStore);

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
      title: 'Brand protection',
      description: 'Which brands are copied most and how fast fakes come down.',
      isPrivate: true,
    }));
  }
}
