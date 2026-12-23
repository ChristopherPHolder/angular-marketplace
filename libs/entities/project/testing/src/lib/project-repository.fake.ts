import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ProjectRepository } from '@marketplace/entities/project/data-access';
import {
  Project,
  ProjectDraft,
  canProjectBecome,
  selectProjects,
} from '@marketplace/entities/project/model';
import { projectMother } from './project.mother';

/**
 * Keeps projects in memory and really lists, finds and changes them.
 * Tell it what there is with `setProjects()`.
 */
@Service({ autoProvided: false })
export class ProjectRepositoryFake
  implements Pick<ProjectRepository, keyof ProjectRepository>
{
  private items: readonly Project[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setProjects(items: readonly Project[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getProjects(): readonly Project[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Project>> {
    this.check();
    return selectProjects(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Project[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Project> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no project ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ProjectDraft): Promise<Project> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = projectMother.build({ status: 'planned', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ProjectDraft>): Promise<Project> {
    const before = await this.get(id);
    if (changes.status && !canProjectBecome(before, changes.status)) {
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

export function provideProjectRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ProjectRepositoryFake,
    { provide: ProjectRepository, useExisting: ProjectRepositoryFake },
  ]);
}
