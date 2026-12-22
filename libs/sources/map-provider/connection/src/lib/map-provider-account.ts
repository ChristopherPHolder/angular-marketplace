import { ApiError } from '@marketplace/core/api/util';
import type {
  MapProviderInputs,
  MapProviderRecords,
  MapProviderResource,
} from './map-provider-records';
import type { GroundFeature, PlaceFeature } from './features';
import type { Position } from './formats';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://maps.invalid/v3';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * The key stands in the address of every request. Places come as GeoJSON, which says
 * the longitude first.
 */
export class MapProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends MapProviderResource>(
    resource: R,
  ): Promise<readonly MapProviderRecords[R][]> {
    const found: MapProviderRecords[R][] = [];
    let path: string | null = this.at(resource, { limit: '50' });
    while (path) {
      const response = await this.send('GET', path);
      const answer = (await response.json()) as {
        results: readonly MapProviderRecords[R][];
        next: string | null;
      };
      found.push(...answer.results);
      // Without our key, so nobody can read it in a log of answers.
      path =
        answer.next &&
        `${answer.next.replace(ADDRESS, '')}&key=${encodeURIComponent(this.reach.key)}`;
    }
    return found;
  }

  async one<R extends MapProviderResource>(
    resource: R,
    id: string,
  ): Promise<MapProviderRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof MapProviderInputs>(
    resource: R,
    input: MapProviderInputs[R],
  ): Promise<MapProviderRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof MapProviderInputs>(
    resource: R,
    id: string,
    input: MapProviderInputs[R],
  ): Promise<MapProviderRecords[R]> {
    return this.read<R>(await this.send('PUT', this.path(resource, id), input));
  }

  async remove(resource: keyof MapProviderInputs, id: string): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
  }

  /** The best answer first. */
  geocode(
    text: string,
    language: string,
    near?: Position,
  ): Promise<readonly PlaceFeature[]> {
    return this.features('geocode', {
      text,
      language,
      ...(near && { near: near.join(',') }),
    });
  }

  /** What is closest to a point. */
  reverse(point: Position, language: string): Promise<readonly PlaceFeature[]> {
    return this.features('reverse', { point: point.join(','), language });
  }

  /** @param box west, south, east, north */
  ground(
    box: readonly [number, number, number, number],
  ): Promise<readonly GroundFeature[]> {
    return this.features('ground', { box: box.join(',') });
  }

  private async features<T>(
    what: string,
    query: Readonly<Record<string, string>>,
  ): Promise<readonly T[]> {
    const response = await this.send('GET', this.at(what, query));
    return ((await response.json()) as { features: readonly T[] }).features;
  }

  private at(
    what: string,
    query: Readonly<Record<string, string>> = {},
  ): string {
    return `/${this.market}/${what}?${new URLSearchParams({ ...query, key: this.reach.key })}`;
  }

  private path(resource: MapProviderResource, id?: string): string {
    return this.at(id ? `${resource}/${encodeURIComponent(id)}` : resource);
  }

  private async read<R extends MapProviderResource>(
    response: Response,
  ): Promise<MapProviderRecords[R]> {
    const answer = (await response.json()) as MapProviderRecords[R];
    return answer;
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
          Math.max(
            1000,
            Date.parse(response.headers.get('Retry-After') ?? '') -
              this.reach.now().getTime() || 0,
          ),
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        error_message?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.error_message ?? 'The map provider refused, and didn’t say why',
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
        Accept: 'application/geo+json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The map provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
