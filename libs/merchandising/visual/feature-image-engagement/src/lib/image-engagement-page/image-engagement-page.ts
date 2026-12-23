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
import { VisualStore } from '@marketplace/merchandising/visual/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'processing', label: 'Processing' },
  { status: 'ready', label: 'Ready' },
  { status: 'rejected', label: 'Rejected' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'merchandising/visual',
    label: 'Lookbooks',
    hint: 'Sets of pictures that tell one story.',
  },
  {
    path: 'merchandising/visual/compose-a-lookbook',
    label: 'Compose a lookbook',
    hint: 'Choose pictures and give them a thread.',
  },
  {
    path: 'merchandising/visual/tag-shoppable-spots',
    label: 'Tag shoppable spots',
    hint: 'Mark a thing in a picture, and link it to its listing.',
  },
];

/** Which pictures people open, zoom and buy from. */
@Component({
  selector: 'merchandising-image-engagement-page',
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
  templateUrl: './image-engagement-page.html',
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
export class ImageEngagementPage {
  private readonly store = inject(VisualStore);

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
      title: 'Image engagement',
      description: 'Which pictures people open, zoom and buy from.',
      isPrivate: true,
    }));
  }
}
