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
import { CoverRow } from '@marketplace/entities/cover/ui';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/certificates-of-cover',
    label: 'Cover certificates',
    hint: 'Certificates issued and still valid.',
  },
  {
    path: 'insurance/certificates-of-cover/issue-a-certificate',
    label: 'Issue a certificate',
    hint: 'A paper for a landlord, a fair or a border.',
  },
  {
    path: 'insurance/certificates-of-cover/reissue-certificates',
    label: 'Reissue certificates',
    hint: 'After a change of name, address or terms.',
  },
];

/** Sent, opened and bounced. */
@Component({
  selector: 'insurance-certificate-delivery-page',
  imports: [
    CoverRow,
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
  templateUrl: './certificate-delivery-page.html',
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
export class CertificateDeliveryPage {
  private readonly store = inject(CertificatesOfCoverStore);

  protected readonly covers = this.store.covers(() => REQUEST);
  protected readonly total = computed(() =>
    this.covers.hasValue() ? this.covers.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Certificate delivery',
      description: 'Sent, opened and bounced.',
      isPrivate: true,
    }));
  }
}
