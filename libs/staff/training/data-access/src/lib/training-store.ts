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
  TrainingLoader,
  TrainingRepository,
} from '@marketplace/entities/training/data-access';
import {
  Training,
  TrainingDraft,
  TrainingStatus,
  nextTrainingStatuses,
} from '@marketplace/entities/training/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<TrainingStatus>[] = [
  { value: 'booked', label: 'Book it' },
  { value: 'passed', label: 'Mark as passed' },
];

/** Courses people take. */
@Service()
export class TrainingStore {
  private readonly trainingsLoader = inject(TrainingLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(TrainingRepository);
  private readonly version = signal(0);

  /** Trainings, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Training> | undefined> {
    const found = this.trainingsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Training | undefined> {
    return this.trainingsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(training: Training): readonly NextStep<TrainingStatus>[] {
    const next = nextTrainingStatuses(training);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(training: Training, status: TrainingStatus): Promise<Training> {
    const moved = await this.repository.change(training.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: TrainingDraft): Promise<Training> {
    const training = await this.repository.create(draft);
    this.refresh();
    return training;
  }

  async change(id: string, changes: Partial<TrainingDraft>): Promise<Training> {
    const training = await this.repository.change(id, changes);
    this.refresh();
    return training;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
