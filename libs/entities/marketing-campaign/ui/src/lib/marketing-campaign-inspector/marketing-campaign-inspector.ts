import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';

import { MarketingCampaignDetailPanel } from '../marketing-campaign-detail-panel/marketing-campaign-detail-panel';
import { MarketingCampaignPrintSheet } from '../marketing-campaign-print-sheet/marketing-campaign-print-sheet';
import { MarketingCampaignQuickEdit } from '../marketing-campaign-quick-edit/marketing-campaign-quick-edit';
import { MarketingCampaignActivity } from '../marketing-campaign-activity/marketing-campaign-activity';
import { MarketingCampaignFlow } from '../marketing-campaign-flow/marketing-campaign-flow';

/** More ways to look at one marketing campaign. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-marketing-campaign-inspector',
  imports: [
    MarketingCampaignActivity,
    MarketingCampaignDetailPanel,
    MarketingCampaignFlow,
    MarketingCampaignPrintSheet,
    MarketingCampaignQuickEdit,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-inspector.html',
  styleUrl: './marketing-campaign-inspector.scss',
})
export class MarketingCampaignInspector {
  readonly marketingCampaign = input.required<MarketingCampaign>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<MarketingCampaign>>();

  protected readonly way = signal('');
}
