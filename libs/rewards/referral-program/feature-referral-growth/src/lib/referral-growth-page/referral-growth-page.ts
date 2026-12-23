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
import { ReferralProgramStore } from '@marketplace/rewards/referral-program/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'running', label: 'Running' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/referral-program',
    label: 'Referrals',
    hint: 'Invitations and what became of them.',
  },
  {
    path: 'rewards/referral-program/set-referral-terms',
    label: 'Set referral terms',
    hint: 'Say what each side gets, and what has to happen first.',
  },
  {
    path: 'rewards/referral-program/reject-a-referral',
    label: 'Reject a referral',
    hint: 'Turn down an invitation that bends the rules.',
  },
];

/** New members who came through a friend. */
@Component({
  selector: 'rewards-referral-growth-page',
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
  templateUrl: './referral-growth-page.html',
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
export class ReferralGrowthPage {
  private readonly store = inject(ReferralProgramStore);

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
      title: 'Referral growth',
      description: 'New members who came through a friend.',
      isPrivate: true,
    }));
  }
}
