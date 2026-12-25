import { ApiError } from '@marketplace/core/api/util';
import { ProviderAccount } from '@marketplace/core/sources/util';
import type {
  DataWarehouseRecords,
  DataWarehouseResource,
} from './data-warehouse-records';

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
export class DataWarehouseAccount extends ProviderAccount {
  readonly provider = 'data warehouse';
  protected readonly address = 'https://warehouse.invalid/v1';

  protected headersOf() {
    return { Authorization: `Bearer ${this.reach.key}` };
  }

  protected reasonIn({ reason }: { reason?: string }) {
    return reason;
  }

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
}
