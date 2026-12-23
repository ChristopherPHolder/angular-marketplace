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
import { PartnerRow } from '@marketplace/entities/partner/ui';
import { PartnersStore } from '@marketplace/marketing/partners/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'applied', label: 'Wants to join' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
  { status: 'declined', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'marketing/partners/partners',
    label: 'Partners',
    hint: 'Everyone in the program.',
  },
  {
    path: 'marketing/partners/become-a-partner',
    label: 'Become a partner',
    hint: 'Tell us who you reach, and how.',
  },
];

/** What partners earn, and who joined lately. */
@Component({
  selector: 'marketing-partner-program-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PartnerRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './partner-program-page.html',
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
export class PartnerProgramPage {
  private readonly store = inject(PartnersStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    applied: this.store.count({ status: 'applied' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
    declined: this.store.count({ status: 'declined' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Partner program',
      description: 'What partners earn, and who joined lately.',
      isPrivate: true,
    }));
  }
}
