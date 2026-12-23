import { Component, computed, inject } from '@angular/core';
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
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-success/policy-center',
    label: 'Selling policies',
    hint: 'Every rule, newest changes first.',
  },
  {
    path: 'seller-success/policy-center/acknowledge-a-policy',
    label: 'Acknowledge a policy',
    hint: 'Confirm that you understood a rule.',
  },
  {
    path: 'seller-success/policy-center/ask-about-a-policy',
    label: 'Ask about a policy',
    hint: 'Not sure what a rule means for you?',
  },
];

/** Where your shop stands against the rules. */
@Component({
  selector: 'seller-success-policy-compliance-page',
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
  templateUrl: './policy-compliance-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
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
export class PolicyCompliancePage {
  private readonly store = inject(PolicyCenterStore);

  protected readonly sellers = this.store.sellers(() => REQUEST);
  protected readonly total = computed(() =>
    this.sellers.hasValue() ? this.sellers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Policy compliance',
      description: 'Where your shop stands against the rules.',
      isPrivate: true,
    }));
  }
}
