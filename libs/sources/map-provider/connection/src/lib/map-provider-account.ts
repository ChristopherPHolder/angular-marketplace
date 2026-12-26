import { Effect } from 'effect';
import {
  Pause,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
  SourceError,
} from '@marketplace/core/sources/util';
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

  protected override pauseIn(
    { headers }: ProviderResponse,
    { now }: Pause,
  ): number {
    const until = Date.parse(headers['retry-after'] ?? '');
    return Math.max(1000, until - now || 0);
  }

  /** The best answer first. */
  geocode(
    text: string,
    language: string,
    near?: Position,
  ): Effect.Effect<readonly PlaceFeature[], SourceError> {
    return this.features('geocode', {
      text,
      language,
      ...(near && { near: near.join(',') }),
    });
  }

  /** What is closest to a point. */
  reverse(
    point: Position,
    language: string,
  ): Effect.Effect<readonly PlaceFeature[], SourceError> {
    return this.features('reverse', { point: point.join(','), language });
  }

  /** @param box west, south, east, north */
  ground(
    box: readonly [number, number, number, number],
  ): Effect.Effect<readonly GroundFeature[], SourceError> {
    return this.features('ground', { box: box.join(',') });
  }

  private features<T>(
    what: string,
    query: Readonly<Record<string, string>>,
  ): Effect.Effect<readonly T[], SourceError> {
    const path = this.listPath(what, `${new URLSearchParams(query)}`);
    return Effect.map(
      this.ask<{ readonly features: readonly T[] }>('GET', path),
      ({ features }) => features,
    );
  }

  protected override path(resource: string, id?: string): string {
    return this.withKey(super.path(resource, id));
  }

  protected override listPath(resource: string, query: string): string {
    return this.withKey(`${super.path(resource)}?${query}`);
  }

  private withKey(path: string): string {
    const key = encodeURIComponent(this.key);
    return `${path}${path.includes('?') ? '&' : '?'}key=${key}`;
  }
}
