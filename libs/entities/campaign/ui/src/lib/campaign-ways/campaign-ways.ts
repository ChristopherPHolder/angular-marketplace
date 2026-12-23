import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Campaign } from '@marketplace/entities/campaign/model';

import { CampaignBoard } from '../campaign-board/campaign-board';
import { CampaignMonth } from '../campaign-month/campaign-month';
import { CampaignTimeline } from '../campaign-timeline/campaign-timeline';
import { CampaignComparison } from '../campaign-comparison/campaign-comparison';
import { CampaignBreakdown } from '../campaign-breakdown/campaign-breakdown';
import { CampaignFigures } from '../campaign-figures/campaign-figures';
import { CampaignWall } from '../campaign-wall/campaign-wall';
import { CampaignListSheet } from '../campaign-list-sheet/campaign-list-sheet';
import { CampaignBulk } from '../campaign-bulk/campaign-bulk';

/** The campaigns of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-campaign-ways',
  imports: [
    CampaignBoard,
    CampaignBreakdown,
    CampaignBulk,
    CampaignComparison,
    CampaignFigures,
    CampaignListSheet,
    CampaignMonth,
    CampaignTimeline,
    CampaignWall,
    TextPipe,
  ],
  templateUrl: './campaign-ways.html',
  styleUrl: './campaign-ways.scss',
})
export class CampaignWays {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Campaign['status'];
  }>();

  protected readonly way = signal('list');
}
