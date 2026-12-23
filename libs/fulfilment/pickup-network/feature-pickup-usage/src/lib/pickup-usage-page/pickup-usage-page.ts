import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { AddressCard } from '@marketplace/entities/address/ui';
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'fulfilment/pickup-network',
    label: 'Pickup points',
    hint: 'Where parcels wait to be collected.',
  },
  {
    path: 'fulfilment/pickup-network/register-a-pickup-point',
    label: 'Register a pickup point',
    hint: 'Turn a shop counter into a collection point.',
  },
  {
    path: 'fulfilment/pickup-network/change-pickup-hours',
    label: 'Change pickup hours',
    hint: 'Holidays and new habits.',
  },
];

/** Which points are busy and which stand empty. */
@Component({
  selector: 'fulfilment-pickup-usage-page',
  imports: [
    AddressCard,
    Arrangement,
    Each,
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
  templateUrl: './pickup-usage-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class PickupUsagePage {
  private readonly store = inject(PickupNetworkStore);

  protected readonly addresses = this.store.addresses(() => REQUEST);
  protected readonly total = computed(() =>
    this.addresses.hasValue() ? this.addresses.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Pickup usage',
      description: 'Which points are busy and which stand empty.',
      isPrivate: true,
    }));
  }
}
