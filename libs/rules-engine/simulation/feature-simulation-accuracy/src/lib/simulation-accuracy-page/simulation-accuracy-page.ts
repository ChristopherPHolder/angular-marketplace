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
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/simulation',
    label: 'Simulations',
    hint: 'Trial runs, and what each would have changed.',
  },
  {
    path: 'rules-engine/simulation/run-a-simulation',
    label: 'Run a simulation',
    hint: 'Try a rule set on past cases, safely.',
  },
  {
    path: 'rules-engine/simulation/replay-past-traffic',
    label: 'Replay past traffic',
    hint: 'Send last week’s requests through a new rule set.',
  },
];

/** How close past simulations came to what really happened. */
@Component({
  selector: 'rules-engine-simulation-accuracy-page',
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
  templateUrl: './simulation-accuracy-page.html',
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
export class SimulationAccuracyPage {
  private readonly store = inject(SimulationStore);

  protected readonly businessRules = this.store.businessRules(() => REQUEST);
  protected readonly total = computed(() =>
    this.businessRules.hasValue()
      ? this.businessRules.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Simulation accuracy',
      description: 'How close past simulations came to what really happened.',
      isPrivate: true,
    }));
  }
}
