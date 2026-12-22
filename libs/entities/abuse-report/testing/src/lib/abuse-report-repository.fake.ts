import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
  canAbuseReportBecome,
  selectAbuseReports,
} from '@marketplace/entities/abuse-report/model';
import { abuseReportMother } from './abuse-report.mother';

/**
 * Keeps reports in memory and really lists, finds and changes them.
 * Tell it what there is with `setAbuseReports()`.
 */
@Service({ autoProvided: false })
export class AbuseReportRepositoryFake
  implements Pick<AbuseReportRepository, keyof AbuseReportRepository>
{
  private items: readonly AbuseReport[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setAbuseReports(items: readonly AbuseReport[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getAbuseReports(): readonly AbuseReport[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<AbuseReport>> {
    this.check();
    return selectAbuseReports(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly AbuseReport[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<AbuseReport> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no report ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: AbuseReportDraft): Promise<AbuseReport> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = abuseReportMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<AbuseReportDraft>,
  ): Promise<AbuseReport> {
    const before = await this.get(id);
    if (changes.status && !canAbuseReportBecome(before, changes.status)) {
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

export function provideAbuseReportRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AbuseReportRepositoryFake,
    { provide: AbuseReportRepository, useExisting: AbuseReportRepositoryFake },
  ]);
}
