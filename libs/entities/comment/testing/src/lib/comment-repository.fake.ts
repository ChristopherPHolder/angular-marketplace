import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CommentRepository } from '@marketplace/entities/comment/data-access';
import {
  Comment,
  CommentDraft,
  canCommentBecome,
  selectComments,
} from '@marketplace/entities/comment/model';
import { commentMother } from './comment.mother';

/**
 * Keeps comments in memory and really lists, finds and changes them.
 * Tell it what there is with `setComments()`.
 */
@Service({ autoProvided: false })
export class CommentRepositoryFake
  implements Pick<CommentRepository, keyof CommentRepository>
{
  private items: readonly Comment[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setComments(items: readonly Comment[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getComments(): readonly Comment[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Comment>> {
    this.check();
    return selectComments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Comment[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Comment> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no comment ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CommentDraft): Promise<Comment> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = commentMother.build({ status: 'published', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CommentDraft>): Promise<Comment> {
    const before = await this.get(id);
    if (changes.status && !canCommentBecome(before, changes.status)) {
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

export function provideCommentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CommentRepositoryFake,
    { provide: CommentRepository, useExisting: CommentRepositoryFake },
  ]);
}
