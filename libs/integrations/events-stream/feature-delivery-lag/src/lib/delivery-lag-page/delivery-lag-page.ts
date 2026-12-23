import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { WebhookRow } from '@marketplace/entities/webhook/ui';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'active', label: 'Active' },
  { status: 'failing', label: 'Doesn’t answer' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'integrations/events-stream',
    label: 'Event types',
    hint: 'The subscriptions and the topics they hear.',
  },
  {
    path: 'integrations/events-stream/subscribe-to-events',
    label: 'Subscribe to events',
    hint: 'Give an address, and we call it when things happen.',
  },
  {
    path: 'integrations/events-stream/filter-a-subscription',
    label: 'Filter a subscription',
    hint: 'Less noise for the receiver.',
  },
];

/** How long events wait before they arrive. */
@Component({
  selector: 'integrations-delivery-lag-page',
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
    TextPipe,
    WebhookRow,
  ],
  templateUrl: './delivery-lag-page.html',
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
export class DeliveryLagPage {
  private readonly store = inject(EventsStreamStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    active: this.store.count({ status: 'active' }),
    failing: this.store.count({ status: 'failing' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Delivery lag',
      description: 'How long events wait before they arrive.',
      isPrivate: true,
    }));
  }
}
