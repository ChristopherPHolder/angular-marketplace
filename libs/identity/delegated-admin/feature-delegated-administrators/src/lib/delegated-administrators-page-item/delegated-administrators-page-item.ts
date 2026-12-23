import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Company } from '@marketplace/entities/company/model';
import { CompanyTitlePipe } from '@marketplace/entities/company/ui';

/** Tells one of the companies from the others. */
@Component({
  selector: 'identity-delegated-administrators-page-item',
  imports: [CompanyTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="company().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'identity/delegated-admin/delegated-administrator/' + company().id
        "
        >{{ company() | companyTitle }}</a
      >
      <small>
        <span>{{ company().contactName }}</span>
        @if (company().managerId) {
          <span>{{ company().managerName }}</span>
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
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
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
export class DelegatedAdministratorsPageItem {
  readonly company = input.required<Company>();
}
