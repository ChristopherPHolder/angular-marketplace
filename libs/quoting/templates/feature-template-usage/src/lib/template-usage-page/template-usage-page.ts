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
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { TemplatesStore } from '@marketplace/quoting/templates/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/templates',
    label: 'Quote templates',
    hint: 'Templates your team may use.',
  },
  {
    path: 'quoting/templates/design-a-quote-template',
    label: 'Design a quote template',
    hint: 'Set how your offers look and read.',
  },
  {
    path: 'quoting/templates/add-a-legal-block',
    label: 'Add a legal block',
    hint: 'Keep approved wording ready to insert.',
  },
];

/** Which templates win, and which are forgotten. */
@Component({
  selector: 'quoting-template-usage-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    QuoteRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './template-usage-page.html',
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
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class TemplateUsagePage {
  private readonly store = inject(TemplatesStore);

  protected readonly quotes = this.store.quotes(() => REQUEST);
  protected readonly total = computed(() =>
    this.quotes.hasValue() ? this.quotes.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Template usage',
      description: 'Which templates win, and which are forgotten.',
      isPrivate: true,
    }));
  }
}
