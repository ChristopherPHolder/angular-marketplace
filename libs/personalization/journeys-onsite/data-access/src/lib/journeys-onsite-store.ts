import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Guided steps across several visits. */
@Service()
export class JourneysOnsiteStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'personalization/journeys-onsite';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly moves = ['paused', 'running', 'ended'] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
