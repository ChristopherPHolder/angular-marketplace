import { Component, computed, inject } from '@angular/core';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CertificateRow } from '@marketplace/entities/certificate/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'catalog-ops/identifiers',
    label: 'Product identifiers',
    hint: 'Products and their codes.',
  },
  {
    path: 'catalog-ops/identifiers/claim-an-identifier-range',
    label: 'Claim an identifier range',
    hint: 'Register the block of numbers you own.',
  },
  {
    path: 'catalog-ops/identifiers/request-an-exemption',
    label: 'Request an exemption',
    hint: 'Sell something that has no barcode.',
  },
];

/** Codes used by more than one product. */
@Component({
  selector: 'catalog-ops-identifier-conflicts-page',
  imports: [
    CertificateRow,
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
  templateUrl: './identifier-conflicts-page.html',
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
export class IdentifierConflictsPage {
  private readonly store = inject(IdentifiersStore);

  protected readonly certificates = this.store.certificates(() => REQUEST);
  protected readonly total = computed(() =>
    this.certificates.hasValue() ? this.certificates.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Identifier conflicts',
      description: 'Codes used by more than one product.',
      isPrivate: true,
    }));
  }
}
