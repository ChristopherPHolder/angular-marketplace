import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { TradeAgreementsStore } from '@marketplace/cross-border/trade-agreements/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { SupplierRow } from '@marketplace/entities/supplier/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'cross-border/trade-agreements',
    label: 'Origin declarations',
    hint: 'Declarations on file, and when they lapse.',
  },
  {
    path: 'cross-border/trade-agreements/request-an-origin-proof',
    label: 'Request an origin proof',
    hint: 'Without proof the full duty applies.',
  },
  {
    path: 'cross-border/trade-agreements/upload-an-agreement',
    label: 'Upload an agreement',
    hint: 'Keep the text where people look.',
  },
];

/** Duty saved, and duty lost for missing proof. */
@Component({
  selector: 'cross-border-preference-usage-page',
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
    SupplierRow,
    TextPipe,
  ],
  templateUrl: './preference-usage-page.html',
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
export class PreferenceUsagePage {
  private readonly store = inject(TradeAgreementsStore);

  protected readonly suppliers = this.store.suppliers(() => REQUEST);
  protected readonly total = computed(() =>
    this.suppliers.hasValue() ? this.suppliers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Preference usage',
      description: 'Duty saved, and duty lost for missing proof.',
      isPrivate: true,
    }));
  }
}
