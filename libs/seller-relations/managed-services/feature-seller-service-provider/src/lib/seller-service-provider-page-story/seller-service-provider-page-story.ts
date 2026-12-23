import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PARTNER_STATUSES,
  Partner,
  PartnerStatus,
} from '@marketplace/entities/partner/model';

const WAY: readonly PartnerStatus[] = ['applied', 'active', 'ended'];

/** What there is to know about this partner. */
@Component({
  selector: 'seller-relations-seller-service-provider-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="partner().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'About' | text }}</h2>
      <p>{{ partner().about }}</p>
    </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SellerServiceProviderPageStory {
  readonly partner = input.required<Partner>();

  protected readonly statuses = PARTNER_STATUSES;
  protected readonly way = WAY;
}
