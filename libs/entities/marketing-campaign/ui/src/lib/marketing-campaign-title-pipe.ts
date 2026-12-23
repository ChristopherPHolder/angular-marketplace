import { Pipe, PipeTransform } from '@angular/core';
import {
  MarketingCampaign,
  marketingCampaignTitle,
} from '@marketplace/entities/marketing-campaign/model';

/** What it is called: `{{ marketingCampaign | marketingCampaignTitle }}`. Nothing while there is none. */
@Pipe({ name: 'marketingCampaignTitle' })
export class MarketingCampaignTitlePipe implements PipeTransform {
  transform(marketingCampaign: MarketingCampaign | null | undefined): string {
    return marketingCampaign ? marketingCampaignTitle(marketingCampaign) : '';
  }
}
