import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ReportRepository } from '@marketplace/entities/report/data-access';
import {
  Report,
  ReportDraft,
  canReportBecome,
  selectReports,
} from '@marketplace/entities/report/model';
import { reportMother } from './report.mother';

/**
 * Keeps reports in memory and really lists, finds and changes them.
 * Tell it what there is with `setReports()`.
 */
@Service({ autoProvided: false })
export class ReportRepositoryFake
  implements Pick<ReportRepository, keyof ReportRepository>
{
  private items: readonly Report[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setReports(items: readonly Report[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getReports(): readonly Report[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Report>> {
    this.check();
    return selectReports(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Report[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Report> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no report ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ReportDraft): Promise<Report> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = reportMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ReportDraft>): Promise<Report> {
    const before = await this.get(id);
    if (changes.status && !canReportBecome(before, changes.status)) {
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

export function provideReportRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ReportRepositoryFake,
    { provide: ReportRepository, useExisting: ReportRepositoryFake },
  ]);
}
