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
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** News we send to sellers. */
@Service()
export class AnnouncementsDeskStore extends KindStore<
  MessageTemplate,
  MessageTemplateDraft
> {
  protected readonly domain = 'seller-relations/announcements-desk';
  protected readonly loader = inject(MessageTemplateLoader);
  protected readonly repository = inject(MessageTemplateRepository);
  protected override readonly moves = [
    'review',
    'active',
    'paused',
    'archived',
  ] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
