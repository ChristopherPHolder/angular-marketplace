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
import { OrderRow } from '@marketplace/entities/order/ui';
import { LimitsStore } from '@marketplace/rules-engine/limits/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rules-engine/limits',
    label: 'Purchase limits',
    hint: 'Caps on quantity and value, and what they protect.',
  },
  {
    path: 'rules-engine/limits/set-a-purchase-limit',
    label: 'Set a purchase limit',
    hint: 'Keep scarce goods from going to one buyer.',
  },
  {
    path: 'rules-engine/limits/unblock-a-shopper',
    label: 'Unblock a shopper',
    hint: 'Let through somebody a limit caught by mistake.',
  },
];

/** How many orders were stopped or trimmed. */
@Component({
  selector: 'rules-engine-limit-effect-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    OrderRow,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './limit-effect-page.html',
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
export class LimitEffectPage {
  private readonly store = inject(LimitsStore);

  protected readonly orders = this.store.orders(() => REQUEST);
  protected readonly total = computed(() =>
    this.orders.hasValue() ? this.orders.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Limit effect',
      description: 'How many orders were stopped or trimmed.',
      isPrivate: true,
    }));
  }
}
