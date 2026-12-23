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
import { AssetRow } from '@marketplace/entities/asset/ui';
import { SpacesStore } from '@marketplace/facilities/spaces/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'available', label: 'Available' },
  { status: 'out', label: 'Lent out' },
  { status: 'workshop', label: 'In the workshop' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'facilities/spaces',
    label: 'Rooms and spaces',
    hint: 'All rooms, with size and state.',
  },
  {
    path: 'facilities/spaces/book-a-room',
    label: 'Book a room',
    hint: 'Find a free room for your meeting.',
  },
  {
    path: 'facilities/spaces/report-a-space-problem',
    label: 'Report a space problem',
    hint: 'A lamp, a chair or the heating.',
  },
];

/** Which rooms are used and which stand empty. */
@Component({
  selector: 'facilities-space-usage-page',
  imports: [
    AssetRow,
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
  templateUrl: './space-usage-page.html',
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
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class SpaceUsagePage {
  private readonly store = inject(SpacesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    available: this.store.count({ status: 'available' }),
    out: this.store.count({ status: 'out' }),
    workshop: this.store.count({ status: 'workshop' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Space usage',
      description: 'Which rooms are used and which stand empty.',
      isPrivate: true,
    }));
  }
}
