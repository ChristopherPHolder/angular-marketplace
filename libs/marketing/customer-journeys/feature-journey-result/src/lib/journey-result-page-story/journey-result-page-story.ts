import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaign,
  MarketingCampaignStatus,
} from '@marketplace/entities/marketing-campaign/model';

const WAY: readonly MarketingCampaignStatus[] = [
  'draft',
  'scheduled',
  'running',
  'done',
];

/** What there is to know about this marketing campaign. */
@Component({
  selector: 'marketing-journey-result-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="marketingCampaign().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'Message' | text }}</h2>
      <p>{{ marketingCampaign().message }}</p>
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
export class JourneyResultPageStory {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected readonly statuses = MARKETING_CAMPAIGN_STATUSES;
  protected readonly way = WAY;
}
