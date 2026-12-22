import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ReviewRepository } from '@marketplace/entities/review/data-access';
import {
  Review,
  ReviewDraft,
  canReviewBecome,
  selectReviews,
} from '@marketplace/entities/review/model';
import { reviewMother } from './review.mother';

/**
 * Keeps reviews in memory and really lists, finds and changes them.
 * Tell it what there is with `setReviews()`.
 */
@Service({ autoProvided: false })
export class ReviewRepositoryFake
  implements Pick<ReviewRepository, keyof ReviewRepository>
{
  private items: readonly Review[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setReviews(items: readonly Review[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getReviews(): readonly Review[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Review>> {
    this.check();
    return selectReviews(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Review[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Review> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no review ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ReviewDraft): Promise<Review> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = reviewMother.build({ status: 'pending', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ReviewDraft>): Promise<Review> {
    const before = await this.get(id);
    if (changes.status && !canReviewBecome(before, changes.status)) {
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

export function provideReviewRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ReviewRepositoryFake,
    { provide: ReviewRepository, useExisting: ReviewRepositoryFake },
  ]);
}
