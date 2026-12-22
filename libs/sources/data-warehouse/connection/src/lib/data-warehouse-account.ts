import { ApiError } from '@marketplace/core/api/util';
import type {
  DataWarehouseRecords,
  DataWarehouseResource,
} from './data-warehouse-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://warehouse.invalid/v1';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;
const FIRST_LOOK = 50;
/** Together about thirteen seconds. */
const MOST_LOOKS = 8;

interface Job {
  readonly id: string;
  readonly state: 'RUNNING' | 'DONE' | 'FAILED';
  readonly columns?: readonly string[];
  readonly rows?: readonly (readonly unknown[])[];
}

/**
 * Doesn’t answer at once. We hand in a question, look again a little later each time,
 * and get a table: the names of the columns, and rows without names.
 */
export class DataWarehouseAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends DataWarehouseResource>(
    resource: R,
  ): Promise<readonly DataWarehouseRecords[R][]> {
    return this.query<R>(`select * from ${resource}`);
  }

  async one<R extends DataWarehouseResource>(
    resource: R,
    id: string,
  ): Promise<DataWarehouseRecords[R] | undefined> {
    const [found] = await this.query<R>(
      `select * from ${resource} where id = :id`,
      { id },
    );
    return found;
  }

  private async query<R extends DataWarehouseResource>(
    statement: string,
    parameters: Readonly<Record<string, string>> = {},
  ): Promise<readonly DataWarehouseRecords[R][]> {
    const asked = await this.send('POST', `/${this.market}/jobs`, {
      statement,
      parameters,
    });
    let job = (await asked.json()) as Job;
    for (let looks = 0; job.state === 'RUNNING'; looks++) {
      if (looks === MOST_LOOKS)
        throw new ApiError(
          503,
          'Counting takes longer than anybody would wait',
        );
      await this.reach.wait(FIRST_LOOK * 2 ** looks);
      job = (await (
        await this.send('GET', `/${this.market}/jobs/${job.id}`)
      ).json()) as Job;
    }
    if (job.state === 'FAILED')
      throw new ApiError(502, 'The data warehouse could not answer');
    const { columns = [], rows = [] } = job;
    return rows.map(
      (row) =>
        Object.fromEntries(
          columns.map((column, index) => [column, row[index]]),
        ) as unknown as DataWarehouseRecords[R],
    );
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 1) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        reason?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.reason ?? 'The data warehouse refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Bearer ${this.reach.key}`,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The data warehouse doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
