import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { Company } from '@marketplace/entities/company/model';
import { CompanyTitlePipe } from '@marketplace/entities/company/ui';

/** Tells one of the companies from the others. */
@Component({
  selector: 'rewards-corporate-gift-programs-page-item',
  imports: [CompanyTitlePipe, Image],
  template: `<ds-image [src]="company().logo?.src" alt="" />
    <div>
      <strong>{{ company() | companyTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class CorporateGiftProgramsPageItem {
  readonly company = input.required<Company>();
}
