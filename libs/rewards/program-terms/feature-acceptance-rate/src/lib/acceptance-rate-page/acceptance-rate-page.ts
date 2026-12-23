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
import { RewardRow } from '@marketplace/entities/reward/ui';
import { ProgramTermsStore } from '@marketplace/rewards/program-terms/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/program-terms',
    label: 'Program terms',
    hint: 'Every version of the terms, newest on top.',
  },
  {
    path: 'rewards/program-terms/publish-new-terms',
    label: 'Publish new terms',
    hint: 'Change the deal openly, with notice.',
  },
  {
    path: 'rewards/program-terms/notify-members-of-a-change',
    label: 'Notify members of a change',
    hint: 'Tell members plainly what changes for them.',
  },
];

/** How many members have said yes. */
@Component({
  selector: 'rewards-acceptance-rate-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    RewardRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './acceptance-rate-page.html',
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
export class AcceptanceRatePage {
  private readonly store = inject(ProgramTermsStore);

  protected readonly rewards = this.store.rewards(() => REQUEST);
  protected readonly total = computed(() =>
    this.rewards.hasValue() ? this.rewards.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Acceptance rate',
      description: 'How many members have said yes.',
      isPrivate: true,
    }));
  }
}
