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
import { NotificationsLogicStore } from '@marketplace/rules-engine/notifications-logic/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/notifications-logic',
    label: 'Sending conditions',
    hint: 'What triggers a message, and what stops it.',
  },
  {
    path: 'rules-engine/notifications-logic/define-when-to-notify',
    label: 'Define when to notify',
    hint: 'Write less, but at the right moment.',
  },
  {
    path: 'rules-engine/notifications-logic/test-a-condition',
    label: 'Test a condition',
    hint: 'See who would get a message before anyone does.',
  },
];

/** Messages held back, and by which rule. */
@Component({
  selector: 'rules-engine-suppression-figures-page',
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
  templateUrl: './suppression-figures-page.html',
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
export class SuppressionFiguresPage {
  private readonly store = inject(NotificationsLogicStore);

  protected readonly notifications = this.store.notifications(() => REQUEST);
  protected readonly total = computed(() =>
    this.notifications.hasValue()
      ? this.notifications.value().total
      : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Suppression figures',
      description: 'Messages held back, and by which rule.',
      isPrivate: true,
    }));
  }
}
