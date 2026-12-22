import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { FormRepository } from '@marketplace/entities/form/data-access';
import {
  Form,
  FormDraft,
  canFormBecome,
  selectForms,
} from '@marketplace/entities/form/model';
import { formMother } from './form.mother';

/**
 * Keeps forms in memory and really lists, finds and changes them.
 * Tell it what there is with `setForms()`.
 */
@Service({ autoProvided: false })
export class FormRepositoryFake
  implements Pick<FormRepository, keyof FormRepository>
{
  private items: readonly Form[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setForms(items: readonly Form[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getForms(): readonly Form[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Form>> {
    this.check();
    return selectForms(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Form[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Form> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no form ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: FormDraft): Promise<Form> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = formMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<FormDraft>): Promise<Form> {
    const before = await this.get(id);
    if (changes.status && !canFormBecome(before, changes.status)) {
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

export function provideFormRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    FormRepositoryFake,
    { provide: FormRepository, useExisting: FormRepositoryFake },
  ]);
}
