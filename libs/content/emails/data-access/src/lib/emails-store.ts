import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MediaStore } from '@marketplace/content/media/data-access';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MessageTemplateStatus>[] = [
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

/** The messages the market sends by email. */
@Service()
export class EmailsStore {
  private readonly messageTemplatesLoader = inject(MessageTemplateLoader);
  private readonly repository = inject(MessageTemplateRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly media = inject(MediaStore);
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
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `test-an-email`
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
        kind: `content/emails/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
