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
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'returns-center/drop-off',
    label: 'Drop-off locations',
    hint: 'Where a parcel can be given in.',
  },
  {
    path: 'returns-center/drop-off/add-a-drop-off-location',
    label: 'Add a drop-off location',
    hint: 'More places make returning painless.',
  },
  {
    path: 'returns-center/drop-off/schedule-a-collection',
    label: 'Schedule a collection',
    hint: 'Empty a full counter before it overflows.',
  },
];

/** Parcels taken in by place and week. */
@Component({
  selector: 'returns-center-drop-off-volume-page',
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
  templateUrl: './drop-off-volume-page.html',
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
export class DropOffVolumePage {
  private readonly store = inject(DropOffStore);

  protected readonly addresses = this.store.addresses(() => REQUEST);
  protected readonly total = computed(() =>
    this.addresses.hasValue() ? this.addresses.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Drop-off volume',
      description: 'Parcels taken in by place and week.',
      isPrivate: true,
    }));
  }
}
