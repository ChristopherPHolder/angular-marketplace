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
import { PromotionCard } from '@marketplace/entities/promotion/ui';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'planned', label: 'Planned' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'personalization/personal-offers',
    label: 'Personal offers',
    hint: 'Offers running and planned.',
  },
  {
    path: 'personalization/personal-offers/create-a-personal-offer',
    label: 'Create a personal offer',
    hint: 'A good reason to come back, for those it fits.',
  },
  {
    path: 'personalization/personal-offers/cap-offer-spend',
    label: 'Cap offer spend',
    hint: 'No discount without a ceiling.',
  },
];

/** Who used an offer and what it brought. */
@Component({
  selector: 'personalization-offer-redemption-page',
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
    PromotionCard,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './offer-redemption-page.html',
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
export class OfferRedemptionPage {
  private readonly store = inject(PersonalOffersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    planned: this.store.count({ status: 'planned' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Offer redemption',
      description: 'Who used an offer and what it brought.',
      isPrivate: true,
    }));
  }
}
