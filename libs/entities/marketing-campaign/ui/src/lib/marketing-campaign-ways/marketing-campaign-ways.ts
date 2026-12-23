import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';

import { MarketingCampaignBoard } from '../marketing-campaign-board/marketing-campaign-board';
import { MarketingCampaignMonth } from '../marketing-campaign-month/marketing-campaign-month';
import { MarketingCampaignTimeline } from '../marketing-campaign-timeline/marketing-campaign-timeline';
import { MarketingCampaignComparison } from '../marketing-campaign-comparison/marketing-campaign-comparison';
import { MarketingCampaignBreakdown } from '../marketing-campaign-breakdown/marketing-campaign-breakdown';
import { MarketingCampaignFigures } from '../marketing-campaign-figures/marketing-campaign-figures';
import { MarketingCampaignWall } from '../marketing-campaign-wall/marketing-campaign-wall';
import { MarketingCampaignListSheet } from '../marketing-campaign-list-sheet/marketing-campaign-list-sheet';
import { MarketingCampaignBulk } from '../marketing-campaign-bulk/marketing-campaign-bulk';

/** The marketing campaigns of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-marketing-campaign-ways',
  imports: [
    MarketingCampaignBoard,
    MarketingCampaignBreakdown,
    MarketingCampaignBulk,
    MarketingCampaignComparison,
    MarketingCampaignFigures,
    MarketingCampaignListSheet,
    MarketingCampaignMonth,
    MarketingCampaignTimeline,
    MarketingCampaignWall,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-ways.html',
  styleUrl: './marketing-campaign-ways.scss',
})
export class MarketingCampaignWays {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: MarketingCampaign['status'];
  }>();

  protected readonly way = signal('list');
}
