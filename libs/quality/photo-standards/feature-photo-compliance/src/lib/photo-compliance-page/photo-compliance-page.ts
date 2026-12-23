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
import { MediaAssetRow } from '@marketplace/entities/media-asset/ui';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'processing', label: 'Processing' },
  { status: 'ready', label: 'Ready' },
  { status: 'rejected', label: 'Rejected' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quality/photo-standards',
    label: 'Photo reviews',
    hint: 'Pictures to check.',
  },
  {
    path: 'quality/photo-standards/set-photo-guidelines',
    label: 'Set photo guidelines',
    hint: 'What a good product picture looks like here.',
  },
  {
    path: 'quality/photo-standards/ask-for-new-photos',
    label: 'Ask for new photos',
    hint: 'Ask a seller to take better pictures.',
  },
];

/** How many pictures meet the rules. */
@Component({
  selector: 'quality-photo-compliance-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MediaAssetRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './photo-compliance-page.html',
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
export class PhotoCompliancePage {
  private readonly store = inject(PhotoStandardsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    processing: this.store.count({ status: 'processing' }),
    ready: this.store.count({ status: 'ready' }),
    rejected: this.store.count({ status: 'rejected' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Photo compliance',
      description: 'How many pictures meet the rules.',
      isPrivate: true,
    }));
  }
}
