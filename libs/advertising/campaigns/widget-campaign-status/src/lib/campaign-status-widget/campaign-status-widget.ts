import { Component, inject } from '@angular/core';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  CampaignStatusOptions,
  readCampaignStatusOptions,
} from '../campaign-status-options';
import { CampaignStatusView } from '../campaign-status-view/campaign-status-view';

/** The newest campaign, from draft to its end. */
@Component({
  selector: 'advertising-campaign-status-widget',
  imports: [CampaignStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="campaigns"
      [heading]="label ? '' : options.title"
      [isEmpty]="campaigns.hasValue() && !campaigns.value().items.length"
      empty="You have no campaign yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the campaigns"
      like="card"
    >
      <ng-template>
        <advertising-campaign-status-view [one]="campaigns.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class CampaignStatusWidget {
  private readonly widget = injectWidget<CampaignStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CampaignsStore);
  protected readonly options = readCampaignStatusOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({
    sort: '-startsAt',
    pageSize: 1,
  }));
}
