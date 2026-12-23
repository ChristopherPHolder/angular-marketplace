import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Campaign } from '@marketplace/entities/campaign/model';

import { CampaignDetailPanel } from '../campaign-detail-panel/campaign-detail-panel';
import { CampaignPrintSheet } from '../campaign-print-sheet/campaign-print-sheet';
import { CampaignQuickEdit } from '../campaign-quick-edit/campaign-quick-edit';
import { CampaignActivity } from '../campaign-activity/campaign-activity';
import { CampaignFlow } from '../campaign-flow/campaign-flow';

/** More ways to look at one campaign. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-campaign-inspector',
  imports: [
    CampaignActivity,
    CampaignDetailPanel,
    CampaignFlow,
    CampaignPrintSheet,
    CampaignQuickEdit,
    TextPipe,
  ],
  templateUrl: './campaign-inspector.html',
  styleUrl: './campaign-inspector.scss',
})
export class CampaignInspector {
  readonly campaign = input.required<Campaign>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Campaign>>();

  protected readonly way = signal('');
}
