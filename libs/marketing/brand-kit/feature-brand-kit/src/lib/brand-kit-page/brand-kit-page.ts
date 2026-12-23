import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MediaAssetRow } from '@marketplace/entities/media-asset/ui';
import { BrandKitStore } from '@marketplace/marketing/brand-kit/data-access';

const REQUEST: ListRequest = { filters: { folder: 'brand' }, pageSize: 6 };
const STATES = [
  { status: 'processing', label: 'Processing' },
  { status: 'ready', label: 'Ready' },
  { status: 'rejected', label: 'Rejected' },
  { status: 'archived', label: 'Archived' },
] as const;

/** The files that are cleared for use. */
@Component({
  selector: 'marketing-brand-kit-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MediaAssetRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './brand-kit-page.html',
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
    section {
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
export class BrandKitPage {
  private readonly store = inject(BrandKitStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    processing: this.store.count({ status: 'processing' }),
    ready: this.store.count({ status: 'ready' }),
    rejected: this.store.count({ status: 'rejected' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Brand kit',
      description: 'The files that are cleared for use.',
      isPrivate: true,
    }));
  }
}
