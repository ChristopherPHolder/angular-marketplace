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
import { FactModelsStore } from '@marketplace/rules-engine/fact-models/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/fact-models',
    label: 'Fact types',
    hint: 'What rules can ask about, with the meaning of each.',
  },
  {
    path: 'rules-engine/fact-models/define-a-fact-type',
    label: 'Define a fact type',
    hint: 'Describe a kind of fact once, so every rule means the same.',
  },
  {
    path: 'rules-engine/fact-models/import-fact-samples',
    label: 'Import fact samples',
    hint: 'Bring real examples to test rules against.',
  },
];

/** Which facts the rules lean on, and which nobody reads. */
@Component({
  selector: 'rules-engine-fact-usage-page',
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
  templateUrl: './fact-usage-page.html',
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
export class FactUsagePage {
  private readonly store = inject(FactModelsStore);

  protected readonly businessRules = this.store.businessRules(() => REQUEST);
  protected readonly total = computed(() =>
    this.businessRules.hasValue()
      ? this.businessRules.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Fact usage',
      description: 'Which facts the rules lean on, and which nobody reads.',
      isPrivate: true,
    }));
  }
}
