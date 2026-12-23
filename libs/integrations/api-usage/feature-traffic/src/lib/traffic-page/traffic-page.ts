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
import { ApiRequestRow } from '@marketplace/entities/api-request/ui';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/api-usage',
    label: 'Consumers',
    hint: 'Recent calls, with who made them.',
  },
  {
    path: 'integrations/api-usage/set-a-quota-for-a-consumer',
    label: 'Set a quota for a consumer',
    hint: 'A fair limit keeps the interface quick for everybody.',
  },
  {
    path: 'integrations/api-usage/block-a-consumer',
    label: 'Block a consumer',
    hint: 'Stop a caller that does harm.',
  },
];

/** Calls, errors and response times. */
@Component({
  selector: 'integrations-traffic-page',
  imports: [
    ApiRequestRow,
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
  templateUrl: './traffic-page.html',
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
export class TrafficPage {
  private readonly store = inject(ApiUsageStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Traffic',
      description: 'Calls, errors and response times.',
      isPrivate: true,
    }));
  }
}
