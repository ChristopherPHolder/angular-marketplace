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
import { LaunchControlStore } from '@marketplace/merchandising/launch-control/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/launch-control',
    label: 'Timed launches',
    hint: 'What opens when, and whether it is ready.',
  },
  {
    path: 'merchandising/launch-control/schedule-a-launch',
    label: 'Schedule a launch',
    hint: 'Pick the minute, and what goes on sale then.',
  },
  {
    path: 'merchandising/launch-control/set-a-queue-for-demand',
    label: 'Set a queue for demand',
    hint: 'Let shoppers in step by step when many arrive at once.',
  },
];

/** Stock, pictures and prices still missing before the doors open. */
@Component({
  selector: 'merchandising-launch-readiness-page',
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
  templateUrl: './launch-readiness-page.html',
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
export class LaunchReadinessPage {
  private readonly store = inject(LaunchControlStore);

  protected readonly listings = this.store.listings(() => REQUEST);
  protected readonly total = computed(() =>
    this.listings.hasValue() ? this.listings.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Launch readiness',
      description:
        'Stock, pictures and prices still missing before the doors open.',
      isPrivate: true,
    }));
  }
}
