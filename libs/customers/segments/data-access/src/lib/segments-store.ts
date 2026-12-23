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
  SegmentLoader,
  SegmentRepository,
} from '@marketplace/entities/segment/data-access';
import {
  Segment,
  SegmentDraft,
  SegmentStatus,
  nextSegmentStatuses,
} from '@marketplace/entities/segment/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SegmentStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'archived', label: 'Archive' },
];

/** Groups of customers. */
@Service()
export class SegmentsStore {
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(SegmentRepository);
  private readonly version = signal(0);

  /** Segments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    const found = this.segmentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(segment: Segment): readonly NextStep<SegmentStatus>[] {
    const next = nextSegmentStatuses(segment);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(segment: Segment, status: SegmentStatus): Promise<Segment> {
    const moved = await this.repository.change(segment.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: SegmentDraft): Promise<Segment> {
    const segment = await this.repository.create(draft);
    this.refresh();
    return segment;
  }

  async change(id: string, changes: Partial<SegmentDraft>): Promise<Segment> {
    const segment = await this.repository.change(id, changes);
    this.refresh();
    return segment;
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
