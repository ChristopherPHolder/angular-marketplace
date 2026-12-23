import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { BrokersStore } from '@marketplace/cross-border/brokers/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ContractRow } from '@marketplace/entities/contract/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/brokers',
    label: 'Customs brokers',
    hint: 'Who clears goods for us, where.',
  },
  {
    path: 'cross-border/brokers/appoint-a-broker',
    label: 'Appoint a broker',
    hint: 'Choose somebody who knows that border.',
  },
  {
    path: 'cross-border/brokers/send-broker-instructions',
    label: 'Send broker instructions',
    hint: 'Tell them before the truck arrives.',
  },
];

/** Clearance times and errors, broker by broker. */
@Component({
  selector: 'cross-border-broker-performance-page',
  imports: [
    ContractRow,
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
  templateUrl: './broker-performance-page.html',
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
export class BrokerPerformancePage {
  private readonly store = inject(BrokersStore);

  protected readonly contracts = this.store.contracts(() => REQUEST);
  protected readonly total = computed(() =>
    this.contracts.hasValue() ? this.contracts.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Broker performance',
      description: 'Clearance times and errors, broker by broker.',
      isPrivate: true,
    }));
  }
}
