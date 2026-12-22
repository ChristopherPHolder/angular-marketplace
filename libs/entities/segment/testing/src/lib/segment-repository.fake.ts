import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SegmentRepository } from '@marketplace/entities/segment/data-access';
import {
  Segment,
  SegmentDraft,
  canSegmentBecome,
  selectSegments,
} from '@marketplace/entities/segment/model';
import { segmentMother } from './segment.mother';

/**
 * Keeps segments in memory and really lists, finds and changes them.
 * Tell it what there is with `setSegments()`.
 */
@Service({ autoProvided: false })
export class SegmentRepositoryFake
  implements Pick<SegmentRepository, keyof SegmentRepository>
{
  private items: readonly Segment[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSegments(items: readonly Segment[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSegments(): readonly Segment[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Segment>> {
    this.check();
    return selectSegments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Segment[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Segment> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no segment ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SegmentDraft): Promise<Segment> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = segmentMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<SegmentDraft>): Promise<Segment> {
    const before = await this.get(id);
    if (changes.status && !canSegmentBecome(before, changes.status)) {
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

export function provideSegmentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SegmentRepositoryFake,
    { provide: SegmentRepository, useExisting: SegmentRepositoryFake },
  ]);
}
