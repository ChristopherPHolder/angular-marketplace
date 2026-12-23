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
import { CatalogRow } from '@marketplace/entities/catalog/ui';
import { LineSheetsStore } from '@marketplace/wholesale/line-sheets/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'published', label: 'Published' },
  { status: 'archived', label: 'Archived' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/line-sheets',
    label: 'Line sheets',
    hint: 'Every sheet, the season it covers and who may see it.',
  },
  {
    path: 'wholesale/line-sheets/compose-a-line-sheet',
    label: 'Compose a line sheet',
    hint: 'Pick a range and decide what dealers see.',
  },
  {
    path: 'wholesale/line-sheets/schedule-a-release',
    label: 'Schedule a release',
    hint: 'A sheet goes out to all chosen dealers at the same moment.',
  },
];

/** Which dealers opened a sheet and which ordered from it. */
@Component({
  selector: 'wholesale-line-sheet-reach-page',
  imports: [
    CatalogRow,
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
  templateUrl: './line-sheet-reach-page.html',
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
export class LineSheetReachPage {
  private readonly store = inject(LineSheetsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    published: this.store.count({ status: 'published' }),
    archived: this.store.count({ status: 'archived' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Line sheet reach',
      description: 'Which dealers opened a sheet and which ordered from it.',
      isPrivate: true,
    }));
  }
}
