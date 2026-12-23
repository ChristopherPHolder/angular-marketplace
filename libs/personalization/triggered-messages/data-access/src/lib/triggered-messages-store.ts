import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MessageTemplateStatus>[] = [
  { value: 'review', label: 'Send for review' },
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Messages sent when something happens. */
@Service()
export class TriggeredMessagesStore {
  private readonly messageTemplatesLoader = inject(MessageTemplateLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(MessageTemplateRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  segments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    return this.segmentsLoader.list(request);
  }

  segment(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `set-up-a-trigger`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `personalization/triggered-messages/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/personalization/triggered-messages/${page}`;
  }
}
