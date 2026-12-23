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
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/renewals-desk',
    label: 'Covers due',
    hint: 'What ends soon, and who hasn’t answered.',
  },
  {
    path: 'insurance/renewals-desk/send-a-renewal-offer',
    label: 'Send a renewal offer',
    hint: 'Ask before the cover lapses.',
  },
  {
    path: 'insurance/renewals-desk/change-renewal-terms',
    label: 'Change renewal terms',
    hint: 'Decide how early we ask and how much prices may move.',
  },
];

/** Renewed, lapsed and why. */
@Component({
  selector: 'insurance-renewal-outcomes-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NotificationCard,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './renewal-outcomes-page.html',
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
export class RenewalOutcomesPage {
  private readonly store = inject(RenewalsDeskStore);

  protected readonly notifications = this.store.notifications(() => REQUEST);
  protected readonly total = computed(() =>
    this.notifications.hasValue()
      ? this.notifications.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Renewal outcomes',
      description: 'Renewed, lapsed and why.',
      isPrivate: true,
    }));
  }
}
