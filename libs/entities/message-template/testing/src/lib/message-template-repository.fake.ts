import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { MessageTemplateRepository } from '@marketplace/entities/message-template/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
  canMessageTemplateBecome,
  selectMessageTemplates,
} from '@marketplace/entities/message-template/model';
import { messageTemplateMother } from './message-template.mother';

/**
 * Keeps messages in memory and really lists, finds and changes them.
 * Tell it what there is with `setMessageTemplates()`.
 */
@Service({ autoProvided: false })
export class MessageTemplateRepositoryFake
  implements Pick<MessageTemplateRepository, keyof MessageTemplateRepository>
{
  private items: readonly MessageTemplate[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setMessageTemplates(items: readonly MessageTemplate[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getMessageTemplates(): readonly MessageTemplate[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<MessageTemplate>> {
    this.check();
    return selectMessageTemplates(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly MessageTemplate[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<MessageTemplate> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no message ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: MessageTemplateDraft): Promise<MessageTemplate> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = messageTemplateMother.build({
      status: 'draft',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<MessageTemplateDraft>,
  ): Promise<MessageTemplate> {
    const before = await this.get(id);
    if (changes.status && !canMessageTemplateBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideMessageTemplateRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MessageTemplateRepositoryFake,
    {
      provide: MessageTemplateRepository,
      useExisting: MessageTemplateRepositoryFake,
    },
  ]);
}
