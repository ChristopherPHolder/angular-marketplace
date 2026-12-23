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
import { ListingRow } from '@marketplace/entities/listing/ui';
import { LabelsBadgesStore } from '@marketplace/merchandising/labels-badges/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/labels-badges',
    label: 'Badges',
    hint: 'Every badge, what it says and where it appears.',
  },
  {
    path: 'merchandising/labels-badges/design-a-badge',
    label: 'Design a badge',
    hint: 'Choose a few words and a colour that say something true.',
  },
  {
    path: 'merchandising/labels-badges/assign-badges-by-rule',
    label: 'Assign badges by rule',
    hint: 'Let listings earn a badge, instead of handing it out.',
  },
];

/** Whether a badge made people click and buy. */
@Component({
  selector: 'merchandising-badge-effect-page',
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
  templateUrl: './badge-effect-page.html',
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
export class BadgeEffectPage {
  private readonly store = inject(LabelsBadgesStore);

  protected readonly listings = this.store.listings(() => REQUEST);
  protected readonly total = computed(() =>
    this.listings.hasValue() ? this.listings.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Badge effect',
      description: 'Whether a badge made people click and buy.',
      isPrivate: true,
    }));
  }
}
