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
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'applied', label: 'Wants to join' },
  { status: 'active', label: 'Active' },
  { status: 'paused', label: 'Paused' },
  { status: 'declined', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/managed-services',
    label: 'Service providers for sellers',
    hint: 'Photographers, agencies and others we recommend.',
  },
  {
    path: 'seller-relations/managed-services/list-a-service-provider',
    label: 'List a service provider',
    hint: 'Add somebody who helps sellers sell.',
  },
  {
    path: 'seller-relations/managed-services/match-a-seller-to-help',
    label: 'Match a seller to help',
    hint: "Connect a seller's problem with someone who solves it.",
  },
];

/** Which services sellers book and how they rate them. */
@Component({
  selector: 'seller-relations-service-uptake-page',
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
  templateUrl: './service-uptake-page.html',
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
export class ServiceUptakePage {
  private readonly store = inject(ManagedServicesStore);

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
      title: 'Service uptake',
      description: 'Which services sellers book and how they rate them.',
      isPrivate: true,
    }));
  }
}
