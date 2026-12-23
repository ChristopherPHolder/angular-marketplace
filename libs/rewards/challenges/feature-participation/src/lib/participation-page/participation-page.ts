import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CampaignCard } from '@marketplace/entities/campaign/ui';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'running', label: 'Running' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/challenges',
    label: 'Challenges',
    hint: 'What members can try for right now.',
  },
  {
    path: 'rewards/challenges/launch-a-challenge',
    label: 'Launch a challenge',
    hint: 'Give members a reason to come back this month.',
  },
  {
    path: 'rewards/challenges/award-a-badge',
    label: 'Award a badge',
    hint: 'Recognise a member outside any challenge.',
  },
];

/** Who joined, who finished and where they stopped. */
@Component({
  selector: 'rewards-participation-page',
  imports: [
    Arrangement,
    CampaignCard,
    Each,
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
  templateUrl: './participation-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class ParticipationPage {
  private readonly store = inject(ChallengesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    running: this.store.count({ status: 'running' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Participation',
      description: 'Who joined, who finished and where they stopped.',
      isPrivate: true,
    }));
  }
}
