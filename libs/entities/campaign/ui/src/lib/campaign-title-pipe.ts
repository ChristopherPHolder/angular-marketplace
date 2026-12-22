import { Pipe, PipeTransform } from '@angular/core';
import { Campaign, campaignTitle } from '@marketplace/entities/campaign/model';

/** What it is called: `{{ campaign | campaignTitle }}`. Nothing while there is none. */
@Pipe({ name: 'campaignTitle' })
export class CampaignTitlePipe implements PipeTransform {
  transform(campaign: Campaign | null | undefined): string {
    return campaign ? campaignTitle(campaign) : '';
  }
}
