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
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/decision-log',
    label: 'Decisions',
    hint: 'Every decision, newest first.',
  },
  {
    path: 'rules-engine/decision-log/flag-a-wrong-decision',
    label: 'Flag a wrong decision',
    hint: 'Say when the machine got it wrong.',
  },
  {
    path: 'rules-engine/decision-log/set-trace-retention',
    label: 'Set trace retention',
    hint: 'Keep records long enough to explain, and no longer.',
  },
];

/** How many decisions each set makes in a day. */
@Component({
  selector: 'rules-engine-decision-volume-page',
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
  templateUrl: './decision-volume-page.html',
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
export class DecisionVolumePage {
  private readonly store = inject(DecisionLogStore);

  protected readonly businessRules = this.store.businessRules(() => REQUEST);
  protected readonly total = computed(() =>
    this.businessRules.hasValue()
      ? this.businessRules.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Decision volume',
      description: 'How many decisions each set makes in a day.',
      isPrivate: true,
    }));
  }
}
