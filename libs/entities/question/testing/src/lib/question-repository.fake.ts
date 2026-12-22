import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { QuestionRepository } from '@marketplace/entities/question/data-access';
import {
  Question,
  QuestionDraft,
  canQuestionBecome,
  selectQuestions,
} from '@marketplace/entities/question/model';
import { questionMother } from './question.mother';

/**
 * Keeps questions in memory and really lists, finds and changes them.
 * Tell it what there is with `setQuestions()`.
 */
@Service({ autoProvided: false })
export class QuestionRepositoryFake
  implements Pick<QuestionRepository, keyof QuestionRepository>
{
  private items: readonly Question[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setQuestions(items: readonly Question[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getQuestions(): readonly Question[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Question>> {
    this.check();
    return selectQuestions(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Question[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Question> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no question ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: QuestionDraft): Promise<Question> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = questionMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<QuestionDraft>): Promise<Question> {
    const before = await this.get(id);
    if (changes.status && !canQuestionBecome(before, changes.status)) {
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

export function provideQuestionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    QuestionRepositoryFake,
    { provide: QuestionRepository, useExisting: QuestionRepositoryFake },
  ]);
}
