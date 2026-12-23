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
import { SellerCard } from '@marketplace/entities/seller/ui';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'pending', label: 'Waiting for approval' },
  { status: 'active', label: 'Active' },
  { status: 'away', label: 'Away' },
  { status: 'blocked', label: 'Blocked' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/onboarding-program',
    label: 'Sellers onboarding',
    hint: "Sellers who joined and aren't selling yet.",
  },
  {
    path: 'seller-relations/onboarding-program/build-an-onboarding-checklist',
    label: 'Build an onboarding checklist',
    hint: 'Decide what has to happen before the first sale.',
  },
  {
    path: 'seller-relations/onboarding-program/unblock-a-seller',
    label: 'Unblock a seller',
    hint: 'Name what they are stuck on and who can help.',
  },
];

/** Days from sign-up to first sale. */
@Component({
  selector: 'seller-relations-onboarding-speed-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    SellerCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './onboarding-speed-page.html',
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
export class OnboardingSpeedPage {
  private readonly store = inject(OnboardingProgramStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    pending: this.store.count({ status: 'pending' }),
    active: this.store.count({ status: 'active' }),
    away: this.store.count({ status: 'away' }),
    blocked: this.store.count({ status: 'blocked' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Onboarding speed',
      description: 'Days from sign-up to first sale.',
      isPrivate: true,
    }));
  }
}
