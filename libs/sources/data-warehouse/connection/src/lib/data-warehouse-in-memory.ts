import {
  Asked,
  DEMO_KEY,
  RowKind,
  Shelf,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstMetrics } from './metrics';

/** The two questions our client asks: everything, or one by its id. */
const STATEMENT = /^select \* from (\w+)( where id = :id)?$/;

interface Question {
  readonly statement: string;
  readonly parameters: Readonly<Record<string, string>>;
}

/**
 * Stands in for the data warehouse as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class DataWarehouseInMemory extends StandIn {
  protected readonly provider = 'data-warehouse';
  protected readonly start = '/v1/';
  protected readonly kinds: Readonly<Record<string, RowKind>> = {
    metrics: { first: firstMetrics },
  };
  /** What was asked, until somebody fetches the answer. */
  private readonly jobs = new Map<string, Question>();
  private last = 0;

  protected isKnown({ request }: Asked) {
    return request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`;
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ reason: message }, { status });
  }

  protected override async serve(
    { request, resource, id }: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    if (!shelf || resource !== 'jobs')
      return this.refuse(404, 'There is nothing here');
    if (!id) {
      const question = (await request.json()) as Question;
      if (!this.kinds[STATEMENT.exec(question.statement)?.[1] ?? ''])
        return this.refuse(400, 'Nobody understands this question');
      const job = `job-${++this.last}`;
      this.jobs.set(job, question);
      return Response.json({ id: job, state: 'RUNNING' }, { status: 202 });
    }
    const question = this.jobs.get(id);
    const [, table = '', byId] =
      STATEMENT.exec(question?.statement ?? '') ?? [];
    const kind = this.kinds[table];
    if (!question || !kind) return this.refuse(404, `There is no job ${id}`);
    this.jobs.delete(id);
    const all = [...shelf.rowsOf(table, kind).values()];
    const rows = byId
      ? all.filter((row) => row.id === question.parameters['id'])
      : all;
    const columns = Object.keys(all[0] ?? {});
    return Response.json({
      id,
      state: 'DONE',
      columns,
      rows: rows.map((row) =>
        columns.map(
          (column) => (row as unknown as Record<string, unknown>)[column],
        ),
      ),
    });
  }
}
