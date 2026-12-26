import {
  Asked,
  DEMO_KEY,
  Row,
  Shelf,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstPlaces, newSavedPlace } from './places';
import { featureAt, findFeatures, groundIn } from './atlas';

/**
 * Stands in for the map provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class MapProviderInMemory extends StandIn {
  protected readonly provider = 'map-provider';
  protected readonly start = '/v3/';
  protected readonly kinds = {
    places: {
      prefix: 'pl_',
      first: firstPlaces,
      fresh: newSavedPlace,
    },
  };

  protected isKnown({ url }: Asked) {
    return url.searchParams.get('key') === DEMO_KEY;
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const from = Number(url.searchParams.get('from') ?? 0);
    const end = from + Number(url.searchParams.get('limit') ?? 50);
    const next = new URL(url);
    next.searchParams.delete('key');
    next.searchParams.set('from', String(end));
    return Response.json({
      results: rows.slice(from, end),
      next: end < rows.length ? next : null,
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ error_message: message }, { status });
  }

  protected override async serve(
    asked: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    const { resource, url } = asked;
    const numbers = (name: string) =>
      (url.searchParams.get(name) ?? '').split(',').map(Number);
    // Streets are called what people there call them, whatever language somebody asks in.
    const language = shelf?.books(resource).world.language ?? 'en';
    const text = url.searchParams.get('text') ?? '';
    switch (resource) {
      case 'geocode':
        return collection(findFeatures(text, numbers('near'), language));
      case 'reverse':
        return collection(featureAt(numbers('point'), language));
      case 'ground':
        return collection(groundIn(numbers('box'), language));
      default:
        return super.serve(asked, shelf);
    }
  }
}

const collection = (features: readonly object[]) =>
  Response.json({ type: 'FeatureCollection', features });
