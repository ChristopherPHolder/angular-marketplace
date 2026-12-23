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
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { TerritoryRulesStore } from '@marketplace/wholesale/territory-rules/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'testing', label: 'Being tried' },
  { status: 'live', label: 'Live' },
  { status: 'off', label: 'Switched off' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'wholesale/territory-rules',
    label: 'Dealer territories',
    hint: 'Regions that are promised to a dealer.',
  },
  {
    path: 'wholesale/territory-rules/grant-a-territory',
    label: 'Grant a territory',
    hint: 'An exclusive region is a promise, so write down its limits.',
  },
  {
    path: 'wholesale/territory-rules/request-an-exclusive-area',
    label: 'Request an exclusive area',
    hint: 'Ask to be the only dealer in your region.',
  },
];

/** Where two dealers claim the same customers, and where nobody is. */
@Component({
  selector: 'wholesale-territory-overlap-page',
  imports: [
    BusinessRuleRow,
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
  templateUrl: './territory-overlap-page.html',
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
export class TerritoryOverlapPage {
  private readonly store = inject(TerritoryRulesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    testing: this.store.count({ status: 'testing' }),
    live: this.store.count({ status: 'live' }),
    off: this.store.count({ status: 'off' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Territory overlap',
      description:
        'Where two dealers claim the same customers, and where nobody is.',
      isPrivate: true,
    }));
  }
}
