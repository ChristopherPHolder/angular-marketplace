import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  CAMPAIGN_STATUSES,
  Campaign,
  CampaignStatus,
} from '@marketplace/entities/campaign/model';

const WAY: readonly CampaignStatus[] = ['draft', 'review', 'running', 'ended'];

/** What there is to know about this campaign. */
@Component({
  selector: 'personalization-onsite-journey-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="campaign().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class OnsiteJourneyPageStory {
  readonly campaign = input.required<Campaign>();

  protected readonly statuses = CAMPAIGN_STATUSES;
  protected readonly way = WAY;
}
