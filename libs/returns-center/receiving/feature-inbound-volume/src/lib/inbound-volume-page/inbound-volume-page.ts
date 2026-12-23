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
import { TaskRow } from '@marketplace/entities/task/ui';
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/receiving',
    label: 'Inbound returns',
    hint: 'What is on the way back, and due when.',
  },
  {
    path: 'returns-center/receiving/receive-a-return',
    label: 'Receive a return',
    hint: 'Scan it, look once, move on.',
  },
  {
    path: 'returns-center/receiving/flag-a-wrong-item',
    label: 'Flag a wrong item',
    hint: 'When the box holds something else.',
  },
];

/** Parcels expected this week against the hands available. */
@Component({
  selector: 'returns-center-inbound-volume-page',
  imports: [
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
    TaskRow,
    TextPipe,
  ],
  templateUrl: './inbound-volume-page.html',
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
export class InboundVolumePage {
  private readonly store = inject(ReceivingStore);

  protected readonly tasks = this.store.tasks(() => REQUEST);
  protected readonly total = computed(() =>
    this.tasks.hasValue() ? this.tasks.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Inbound volume',
      description: 'Parcels expected this week against the hands available.',
      isPrivate: true,
    }));
  }
}
