import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Certificate } from '@marketplace/entities/certificate/model';
import { CertificateTitlePipe } from '@marketplace/entities/certificate/ui';

/** Tells one of the certificates from the others. */
@Component({
  selector: 'organization-exemption-certificates-page-item',
  imports: [CertificateTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="shield" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'organization/tax-exemptions/exemption-certificate/' +
          certificate().id
        "
        >{{ certificate() | certificateTitle }}</a
      >
      <small>
        @if (certificate().companyId) {
          <span>{{ certificate().companyName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class ExemptionCertificatesPageItem {
  readonly certificate = input.required<Certificate>();
}
