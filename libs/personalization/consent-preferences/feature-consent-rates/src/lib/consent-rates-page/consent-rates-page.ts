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
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { ConsentPreferencesStore } from '@marketplace/personalization/consent-preferences/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'published', label: 'Published' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'personalization/consent-preferences',
    label: 'Consent records',
    hint: 'The consent choices and their texts.',
  },
  {
    path: 'personalization/consent-preferences/design-a-consent-choice',
    label: 'Design a consent choice',
    hint: 'Ask in plain words, with no tricks.',
  },
  {
    path: 'personalization/consent-preferences/honor-a-withdrawal',
    label: 'Honor a withdrawal',
    hint: 'A no has to take effect quickly.',
  },
];

/** How many agree to what. */
@Component({
  selector: 'personalization-consent-rates-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PolicyRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './consent-rates-page.html',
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
export class ConsentRatesPage {
  private readonly store = inject(ConsentPreferencesStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    published: this.store.count({ status: 'published' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Consent rates',
      description: 'How many agree to what.',
      isPrivate: true,
    }));
  }
}
