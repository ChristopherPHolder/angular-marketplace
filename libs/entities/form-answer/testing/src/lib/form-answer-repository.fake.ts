import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { FormAnswerRepository } from '@marketplace/entities/form-answer/data-access';
import {
  FormAnswer,
  FormAnswerDraft,
  canFormAnswerBecome,
  selectFormAnswers,
} from '@marketplace/entities/form-answer/model';
import { formAnswerMother } from './form-answer.mother';

/**
 * Keeps answers in memory and really lists, finds and changes them.
 * Tell it what there is with `setFormAnswers()`.
 */
@Service({ autoProvided: false })
export class FormAnswerRepositoryFake
  implements Pick<FormAnswerRepository, keyof FormAnswerRepository>
{
  private items: readonly FormAnswer[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setFormAnswers(items: readonly FormAnswer[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getFormAnswers(): readonly FormAnswer[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<FormAnswer>> {
    this.check();
    return selectFormAnswers(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly FormAnswer[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<FormAnswer> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no answer ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: FormAnswerDraft): Promise<FormAnswer> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = formAnswerMother.build({ status: 'new', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<FormAnswerDraft>,
  ): Promise<FormAnswer> {
    const before = await this.get(id);
    if (changes.status && !canFormAnswerBecome(before, changes.status)) {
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

export function provideFormAnswerRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    FormAnswerRepositoryFake,
    { provide: FormAnswerRepository, useExisting: FormAnswerRepositoryFake },
  ]);
}
