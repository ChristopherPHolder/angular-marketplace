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
import { FormAnswerLoader } from '@marketplace/entities/form-answer/data-access';
import { FormAnswer } from '@marketplace/entities/form-answer/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import {
  Form,
  FormDraft,
  FormStatus,
  nextFormStatuses,
} from '@marketplace/entities/form/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<FormStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'closed', label: 'Close', isFinal: true },
  { value: 'archived', label: 'Archive' },
];

/** Questions people fill in, and what they answered. */
@Service()
export class FormsStore {
  private readonly formsLoader = inject(FormLoader);
  private readonly formAnswersLoader = inject(FormAnswerLoader);
  private readonly repository = inject(FormRepository);
  private readonly version = signal(0);

  /** Forms, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Form> | undefined> {
    const found = this.formsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Form | undefined> {
    return this.formsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(form: Form): readonly NextStep<FormStatus>[] {
    const next = nextFormStatuses(form);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(form: Form, status: FormStatus): Promise<Form> {
    const moved = await this.repository.change(form.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: FormDraft): Promise<Form> {
    const form = await this.repository.create(draft);
    this.refresh();
    return form;
  }

  async change(id: string, changes: Partial<FormDraft>): Promise<Form> {
    const form = await this.repository.change(id, changes);
    this.refresh();
    return form;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  formAnswers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<FormAnswer> | undefined> {
    return this.formAnswersLoader.list(request);
  }

  formAnswer(
    id: () => string | undefined,
  ): ResourceRef<FormAnswer | undefined> {
    return this.formAnswersLoader.one(id);
  }
}
