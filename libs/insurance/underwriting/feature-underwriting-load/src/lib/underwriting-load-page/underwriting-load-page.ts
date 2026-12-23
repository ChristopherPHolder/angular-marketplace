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
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { UnderwritingStore } from '@marketplace/insurance/underwriting/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/underwriting',
    label: 'Referred risks',
    hint: 'Cases the rules could not decide.',
  },
  {
    path: 'insurance/underwriting/decide-on-a-risk',
    label: 'Decide on a risk',
    hint: 'Accept, price higher or decline.',
  },
  {
    path: 'insurance/underwriting/write-an-underwriting-rule',
    label: 'Write an underwriting rule',
    hint: 'Let the plain cases decide themselves.',
  },
];

/** Referrals waiting, and how long they take. */
@Component({
  selector: 'insurance-underwriting-load-page',
  imports: [
    BusinessRuleRow,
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
  templateUrl: './underwriting-load-page.html',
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
export class UnderwritingLoadPage {
  private readonly store = inject(UnderwritingStore);

  protected readonly businessRules = this.store.businessRules(() => REQUEST);
  protected readonly total = computed(() =>
    this.businessRules.hasValue()
      ? this.businessRules.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Underwriting load',
      description: 'Referrals waiting, and how long they take.',
      isPrivate: true,
    }));
  }
}
