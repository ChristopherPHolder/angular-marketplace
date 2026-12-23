import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  CAMPAIGN_STATUSES,
  Campaign,
  CampaignStatus,
} from '@marketplace/entities/campaign/model';
import { CampaignTitlePipe } from '@marketplace/entities/campaign/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<CampaignStatus, string>>> = {
  review: 'We look at it, usually within a day.',
  running: 'People see it now.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'advertising-campaign-status-view',
  imports: [CampaignTitlePipe, Link, MarketLink, Moments, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | campaignTitle }}</strong>
      <a dsLink [coreMarketLink]="'advertising/campaigns'">{{
        'All campaigns' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class CampaignStatusView {
  readonly one = input.required<Campaign>();

  protected readonly statuses = CAMPAIGN_STATUSES;
  protected readonly way: readonly CampaignStatus[] = [
    'draft',
    'review',
    'running',
    'ended',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Starts', at: this.one().startsAt },
    { label: 'Ends', at: this.one().endsAt },
  ]);
}
