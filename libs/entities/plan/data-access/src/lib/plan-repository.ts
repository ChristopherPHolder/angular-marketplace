import { Service, inject } from '@angular/core';
import {
  ApiClient,
  ApiError,
  ListRequest,
  Page,
  toQueryParams,
  withEmptied,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { PlanSource } from '@marketplace/entities/plan/contract';
import { Plan, PlanDraft, readPlan } from '@marketplace/entities/plan/model';

/** So many ids still fit in one address. */
const IDS_AT_ONCE = 50;

/** The plans of the current market, from our own backend. */
@Service()
export class PlanRepository implements PlanSource {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async list(request: ListRequest = {}): Promise<Page<Plan>> {
    const page = await this.api.get<Page<unknown>>(
      this.path(),
      toQueryParams(request),
    );
    return { ...page, items: readAll(page.items) };
  }

  async find(ids: readonly string[]): Promise<readonly Plan[]> {
    const wanted = [...new Set(ids)];
    const parts = Array.from(
      { length: Math.ceil(wanted.length / IDS_AT_ONCE) },
      (_, index) =>
        wanted.slice(index * IDS_AT_ONCE, (index + 1) * IDS_AT_ONCE),
    );
    const answers = await Promise.all(
      parts.map((part) =>
        this.api.get<Page<unknown>>(this.path(), { ids: part.join() }),
      ),
    );
    const found = new Map(
      answers
        .flatMap(({ items }) => readAll(items))
        .map((one) => [one.id, one]),
    );
    return ids.map((id) => found.get(id)).filter((one) => one !== undefined);
  }

  /** The one with this id. Rejects when there is none. */
  async get(id: string): Promise<Plan> {
    return readOne(await this.api.get<unknown>(this.path(id)));
  }

  async create(draft: PlanDraft): Promise<Plan> {
    return readOne(await this.api.post<unknown>(this.path(), draft));
  }

  async change(id: string, changes: Partial<PlanDraft>): Promise<Plan> {
    return readOne(
      await this.api.put<unknown>(this.path(id), withEmptied(changes)),
    );
  }

  remove(id: string): Promise<void> {
    return this.api.delete(this.path(id));
  }

  private path(id?: string): string {
    const all = `markets/${this.market.configuration().market}/plans`;
    return id === undefined ? all : `${all}/${encodeURIComponent(id)}`;
  }
}

/** What isn't complete is left out, so one broken entry doesn't take the list with it. */
function readAll(items: readonly unknown[]): readonly Plan[] {
  return items.map(readPlan).filter((one) => one !== undefined);
}

function readOne(value: unknown): Plan {
  const chosenPlan = readPlan(value);
  if (!chosenPlan) throw new ApiError(502, 'The answer made no sense');
  return chosenPlan;
}
