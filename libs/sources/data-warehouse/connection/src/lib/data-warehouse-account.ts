import { Effect } from 'effect';
import {
  ProviderAccount,
  SourceError,
  SourceUnavailable,
} from '@marketplace/core/sources/util';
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

  protected headersOf(key: string) {
    return { Authorization: `Bearer ${key}` };
  }

  protected reasonIn({ reason }: { reason?: string }) {
    return reason;
  }

  /** Everything of one kind, however many pages that takes. */
  all<R extends DataWarehouseResource>(
    resource: R,
  ): Effect.Effect<readonly DataWarehouseRecords[R][], SourceError> {
    return this.query(`select * from ${resource}`);
  }

  one<R extends DataWarehouseResource>(
    resource: R,
    id: string,
  ): Effect.Effect<DataWarehouseRecords[R] | undefined, SourceError> {
    return Effect.map(
      this.query<DataWarehouseRecords[R]>(
        `select * from ${resource} where id = :id`,
        { id },
      ),
      ([found]) => found,
    );
  }

  private readonly query = Effect.fnUntraced(function* <Row>(
    this: DataWarehouseAccount,
    statement: string,
    parameters: Readonly<Record<string, string>> = {},
  ): Effect.fn.Return<readonly Row[], SourceError> {
    const jobs = `/${this.market}/jobs`;
    let job = yield* this.ask<Job>('POST', jobs, { statement, parameters });
    for (let looks = 0; job.state === 'RUNNING'; looks++) {
      if (looks === MOST_LOOKS) {
        return yield* new SourceUnavailable({
          message: 'Counting takes longer than anybody would wait',
        });
      }
      yield* Effect.sleep(FIRST_LOOK * 2 ** looks);
      job = yield* this.ask<Job>('GET', `${jobs}/${job.id}`);
    }
    if (job.state === 'FAILED') {
      return yield* new SourceUnavailable({
        message: 'The data warehouse could not answer',
      });
    }
    const { columns = [], rows = [] } = job;
    return rows.map(
      (row) =>
        Object.fromEntries(
          columns.map((column, index) => [column, row[index]]),
        ) as Row,
    );
  });
}
