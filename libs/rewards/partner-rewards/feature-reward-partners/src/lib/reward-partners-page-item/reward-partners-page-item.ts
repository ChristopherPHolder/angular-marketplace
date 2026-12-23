import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { Partner } from '@marketplace/entities/partner/model';
import { PartnerTitlePipe } from '@marketplace/entities/partner/ui';

/** Tells one of the partners from the others. */
@Component({
  selector: 'rewards-reward-partners-page-item',
  imports: [Image, PartnerTitlePipe],
  template: `<ds-image [src]="partner().logo?.src" alt="" />
    <div>
      <strong>{{ partner() | partnerTitle }}</strong>
      <small>
        <span>{{ partner().userName }}</span>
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
export class RewardPartnersPageItem {
  readonly partner = input.required<Partner>();
}
