import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import {
  Metric,
  MetricDraft,
  selectMetrics,
} from '@marketplace/entities/metric/model';
import { metricMother } from './metric.mother';

/**
 * Keeps numbers in memory and really lists, finds and changes them.
 * Tell it what there is with `setMetrics()`.
 */
@Service({ autoProvided: false })
export class MetricRepositoryFake
  implements Pick<MetricRepository, keyof MetricRepository>
{
  private items: readonly Metric[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setMetrics(items: readonly Metric[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getMetrics(): readonly Metric[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Metric>> {
    this.check();
    return selectMetrics(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Metric[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Metric> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no number ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: MetricDraft): Promise<Metric> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = metricMother.build({ ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<MetricDraft>): Promise<Metric> {
    const before = await this.get(id);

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

export function provideMetricRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MetricRepositoryFake,
    { provide: MetricRepository, useExisting: MetricRepositoryFake },
  ]);
}
