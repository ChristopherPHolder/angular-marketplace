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
import { CarrierRow } from '@marketplace/entities/carrier/ui';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'setup', label: 'Being set up' },
  { status: 'active', label: 'In use' },
  { status: 'paused', label: 'Paused' },
  { status: 'ended', label: 'Ended' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'shipping-desk/carriers',
    label: 'Carriers',
    hint: 'Who we work with and on what terms.',
  },
  {
    path: 'shipping-desk/carriers/add-a-carrier',
    label: 'Add a carrier',
    hint: 'Bring another firm to compare against.',
  },
  {
    path: 'shipping-desk/carriers/connect-a-carrier-account',
    label: 'Connect a carrier account',
    hint: 'Use your own rates with a carrier.',
  },
];

/** Which carrier moves how much, and how punctually. */
@Component({
  selector: 'shipping-desk-carrier-mix-page',
  imports: [
    CarrierRow,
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
  templateUrl: './carrier-mix-page.html',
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
export class CarrierMixPage {
  private readonly store = inject(CarriersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    setup: this.store.count({ status: 'setup' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
    ended: this.store.count({ status: 'ended' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Carrier mix',
      description: 'Which carrier moves how much, and how punctually.',
      isPrivate: true,
    }));
  }
}
