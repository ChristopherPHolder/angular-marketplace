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
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/rule-releases',
    label: 'Rule releases',
    hint: 'What went out, what is planned and what was rolled back.',
  },
  {
    path: 'rules-engine/rule-releases/schedule-a-rule-release',
    label: 'Schedule a rule release',
    hint: 'Choose when approved rules start to count.',
  },
  {
    path: 'rules-engine/rule-releases/roll-back-a-release',
    label: 'Roll back a release',
    hint: 'Return to what worked, and note why.',
  },
];

/** What each release changed in decisions and complaints. */
@Component({
  selector: 'rules-engine-release-outcomes-page',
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
  templateUrl: './release-outcomes-page.html',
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
export class ReleaseOutcomesPage {
  private readonly store = inject(RuleReleasesStore);

  protected readonly businessRules = this.store.businessRules(() => REQUEST);
  protected readonly total = computed(() =>
    this.businessRules.hasValue()
      ? this.businessRules.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Release outcomes',
      description: 'What each release changed in decisions and complaints.',
      isPrivate: true,
    }));
  }
}
