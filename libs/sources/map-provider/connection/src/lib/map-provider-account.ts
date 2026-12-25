import { ProviderPage, ProviderRecords } from '@marketplace/core/sources/util';
import type {
  MapProviderInputs,
  MapProviderRecords,
} from './map-provider-records';
import type { GroundFeature, PlaceFeature } from './features';
import type { Position } from './formats';

interface Listed {
  readonly results: readonly unknown[];
  readonly next: string | null;
}

/**
 * The key stands in the address of every request. Places come as GeoJSON, which says
 * the longitude first.
 */
export class MapProviderAccount extends ProviderRecords<
  MapProviderRecords,
  MapProviderInputs
> {
  readonly provider = 'map provider';
  protected readonly address = 'https://maps.invalid/v3';
  protected readonly firstPage = 'limit=50';

  protected headersOf() {
    return { Accept: 'application/geo+json' };
  }

  protected reasonIn({ error_message }: { error_message?: string }) {
    return error_message;
  }

  protected pageIn({ results, next }: Listed): ProviderPage<unknown> {
    return {
      items: results,
      // Without our key, so nobody can read it in a log of answers.
      next: next && this.withKey(next.replace(this.address, '')),
    };
  }

  protected override pauseIn({ headers }: Response): number {
    const until = Date.parse(headers.get('Retry-After') ?? '');
    return Math.max(1000, until - this.reach.now().getTime() || 0);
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
    const path = this.listPath(what, `${new URLSearchParams(query)}`);
    const response = await this.send('GET', path);
    return ((await response.json()) as { features: readonly T[] }).features;
  }

  protected override path(resource: string, id?: string): string {
    return this.withKey(super.path(resource, id));
  }

  protected override listPath(resource: string, query: string): string {
    return this.withKey(`${super.path(resource)}?${query}`);
  }

  private withKey(path: string): string {
    const key = encodeURIComponent(this.reach.key);
    return `${path}${path.includes('?') ? '&' : '?'}key=${key}`;
  }
}
