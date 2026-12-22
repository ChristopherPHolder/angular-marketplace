import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SourceConnectionRepository } from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
  canSourceConnectionBecome,
  selectSourceConnections,
} from '@marketplace/entities/source-connection/model';
import { sourceConnectionMother } from './source-connection.mother';

/**
 * Keeps connected sources in memory and really lists, finds and changes them.
 * Tell it what there is with `setSourceConnections()`.
 */
@Service({ autoProvided: false })
export class SourceConnectionRepositoryFake
  implements Pick<SourceConnectionRepository, keyof SourceConnectionRepository>
{
  private items: readonly SourceConnection[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSourceConnections(items: readonly SourceConnection[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSourceConnections(): readonly SourceConnection[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<SourceConnection>> {
    this.check();
    return selectSourceConnections(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly SourceConnection[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<SourceConnection> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no connected source ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SourceConnectionDraft): Promise<SourceConnection> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = sourceConnectionMother.build({
      status: 'setup',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<SourceConnectionDraft>,
  ): Promise<SourceConnection> {
    const before = await this.get(id);
    if (changes.status && !canSourceConnectionBecome(before, changes.status)) {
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

export function provideSourceConnectionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SourceConnectionRepositoryFake,
    {
      provide: SourceConnectionRepository,
      useExisting: SourceConnectionRepositoryFake,
    },
  ]);
}
