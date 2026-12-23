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
import { ConfiguratorStore } from '@marketplace/quoting/configurator/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'To approve' },
  { status: 'approved', label: 'Approved' },
  { status: 'retired', label: 'No longer sold' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/configurator',
    label: 'Configurable offers',
    hint: 'Models that buyers can configure.',
  },
  {
    path: 'quoting/configurator/model-a-configurable-offer',
    label: 'Model a configurable offer',
    hint: 'Describe what can be chosen.',
  },
  {
    path: 'quoting/configurator/add-a-compatibility-rule',
    label: 'Add a compatibility rule',
    hint: 'Stop combinations that cannot be built.',
  },
];

/** Which options are chosen, and which never are. */
@Component({
  selector: 'quoting-option-popularity-page',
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
  templateUrl: './option-popularity-page.html',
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
export class OptionPopularityPage {
  private readonly store = inject(ConfiguratorStore);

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
      title: 'Option popularity',
      description: 'Which options are chosen, and which never are.',
      isPrivate: true,
    }));
  }
}
