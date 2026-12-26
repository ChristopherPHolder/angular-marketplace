import {
  Asked,
  DEMO_KEY,
  RowKind,
  Shelf,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstStock } from './stock';
import { firstDealers } from './dealers';
import { firstPhotos } from './photos';
import { writeTable } from './table';

/**
 * Stands in for the dealer feed as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class DealerFeedInMemory extends StandIn {
  protected readonly provider = 'dealer-feed';
  protected readonly start = '/export/';
  protected override readonly hasOwnGoods = true;
  protected readonly kinds: Readonly<Record<string, RowKind>> = {
    stock: { first: firstStock },
    dealers: { first: firstDealers },
    photos: { first: firstPhotos },
  };

  protected isKnown({ request, market }: Asked) {
    return (
      request.headers.get('Authorization') ===
      `Basic ${btoa(`${market}:${DEMO_KEY}`)}`
    );
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ message }, { status });
  }

  protected override async serve(
    { request, resource }: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    const table = resource.replace(/\.csv$/, '');
    const kind = this.kinds[table];
    if (!shelf || !kind) return this.refuse(404, 'There is no such file');
    if (request.method !== 'GET')
      return this.refuse(405, 'This can only be read');
    // The file of this night.
    const tag = `"${table}-${this.now().toISOString().slice(0, 10)}"`;
    if (request.headers.get('If-None-Match') === tag)
      return new Response(null, { status: 304 });
    const rows = [...shelf.rowsOf(table, kind).values()];
    return new Response(
      writeTable(rows as unknown as readonly Record<string, string | null>[]),
      {
        headers: { ETag: tag, 'Content-Type': 'text/csv; charset=utf-8' },
      },
    );
  }
}
