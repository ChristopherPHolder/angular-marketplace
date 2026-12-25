import {
  Asked,
  DEMO_KEY,
  Row,
  Shelf,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstAssets, newAsset } from './assets';
import { UploadDesk } from './upload-desk';

/**
 * Stands in for the media host as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class MediaHostInMemory extends StandIn {
  protected readonly provider = 'media-host';
  protected readonly start = '/api/v1/';
  protected readonly kinds = {
    assets: {
      prefix: 'as_',
      first: firstAssets,
      fresh: newAsset,
    },
  };
  private readonly desks = new Map<string, UploadDesk>();

  protected isKnown({ request, market }: Asked) {
    return (
      request.headers.get('Authorization') ===
      `Basic ${btoa(`${market}:${DEMO_KEY}`)}`
    );
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const start = Number(url.searchParams.get('next_cursor') ?? 0);
    const end = start + Number(url.searchParams.get('max_results') ?? 40);
    return Response.json({
      resources: rows.slice(start, end),
      ...(end < rows.length && { next_cursor: String(end) }),
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ error: { message } }, { status });
  }

  protected override async serve(
    asked: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    const { request, market, resource, id } = asked;
    if (resource !== 'uploads') return super.serve(asked, shelf);
    const desk = this.desks.get(market) ?? new UploadDesk(market, this.now);
    this.desks.set(market, desk);
    return desk.answer(request, id);
  }
}
