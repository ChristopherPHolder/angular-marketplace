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
import { ItemRow } from '@marketplace/entities/item/ui';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'retired', label: 'No longer sold' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/bundles',
    label: 'Quote bundles',
    hint: 'Bundles your team can add to a quote.',
  },
  {
    path: 'quoting/bundles/compose-a-bundle',
    label: 'Compose a bundle',
    hint: 'Group things that belong together.',
  },
  {
    path: 'quoting/bundles/retire-a-bundle',
    label: 'Retire a bundle',
    hint: 'Take a bundle off the shelf.',
  },
];

/** What each bundle earns compared with its parts. */
@Component({
  selector: 'quoting-bundle-margin-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ItemRow,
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
  templateUrl: './bundle-margin-page.html',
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
export class BundleMarginPage {
  private readonly store = inject(BundlesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    approved: this.store.count({ status: 'approved' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Bundle margin',
      description: 'What each bundle earns compared with its parts.',
      isPrivate: true,
    }));
  }
}
