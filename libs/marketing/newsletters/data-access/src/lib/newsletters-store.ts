import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Letters to the people who asked for them. */
@Service()
export class NewslettersStore extends KindStore<
  MessageTemplate,
  MessageTemplateDraft
> {
  protected readonly domain = 'marketing/newsletters';
  protected readonly loader = inject(MessageTemplateLoader);
  protected readonly repository = inject(MessageTemplateRepository);
  protected override readonly moves = ['active', 'paused', 'archived'] as const;
  protected override readonly leavesTracesIn = [inject(CampaignsStore)];
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
