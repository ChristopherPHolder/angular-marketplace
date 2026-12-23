import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
  MessageTemplateStatus,
  nextMessageTemplateStatuses,
} from '@marketplace/entities/message-template/model';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';
import { Segment } from '@marketplace/entities/segment/model';
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MessageTemplateStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'archived', label: 'Archive' },
];

/** Letters to the people who asked for them. */
@Service()
export class NewslettersStore {
  private readonly messageTemplatesLoader = inject(MessageTemplateLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(MessageTemplateRepository);
  private readonly campaigns = inject(CampaignsStore);
  private readonly version = signal(0);

  /** Messages, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MessageTemplate> | undefined> {
    const found = this.messageTemplatesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<MessageTemplate | undefined> {
    return this.messageTemplatesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    messageTemplate: MessageTemplate,
  ): readonly NextStep<MessageTemplateStatus>[] {
    const next = nextMessageTemplateStatuses(messageTemplate);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    messageTemplate: MessageTemplate,
    status: MessageTemplateStatus,
  ): Promise<MessageTemplate> {
    const moved = await this.repository.change(messageTemplate.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: MessageTemplateDraft): Promise<MessageTemplate> {
    const messageTemplate = await this.repository.create(draft);
    this.refresh();
    return messageTemplate;
  }

  async change(
    id: string,
    changes: Partial<MessageTemplateDraft>,
  ): Promise<MessageTemplate> {
    const messageTemplate = await this.repository.change(id, changes);
    this.refresh();
    return messageTemplate;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.campaigns.refresh();
  }

  segments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    return this.segmentsLoader.list(request);
  }

  segment(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }
}
