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
import { ReleaseRow } from '@marketplace/entities/release/ui';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'rolling', label: 'Rolling out' },
  { status: 'live', label: 'Live' },
  { status: 'rolled-back', label: 'Taken back' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/environments',
    label: 'Integration environments',
    hint: 'Releases of configuration, by stage.',
  },
  {
    path: 'integrations/environments/clone-an-environment',
    label: 'Clone an environment',
    hint: 'Try changes on a copy first.',
  },
  {
    path: 'integrations/environments/promote-a-configuration',
    label: 'Promote a configuration',
    hint: 'Move a tested setup on, with a way back.',
  },
];

/** What has moved from test to live and what waits. */
@Component({
  selector: 'integrations-promotion-status-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    ReleaseRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './promotion-status-page.html',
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
export class PromotionStatusPage {
  private readonly store = inject(EnvironmentsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    rolling: this.store.count({ status: 'rolling' }),
    live: this.store.count({ status: 'live' }),
    'rolled-back': this.store.count({ status: 'rolled-back' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Promotion status',
      description: 'What has moved from test to live and what waits.',
      isPrivate: true,
    }));
  }
}
