/** Knows where things are, draws them, and remembers the addresses people saved. */
export default {
  name: 'map-provider',
  what: 'the map provider',
  about:
    'Finds places, names points, draws the ground, and keeps saved addresses.',
  style: {
    names: 'snake',
    words: 'upper',
    date: 'iso',
    coordinates: 'position',
  },
  dialect: {
    about:
      'The key stands in the address of every request. Places come as GeoJSON, which says\n * the longitude first.',
    address: 'https://maps.invalid/v3',
    headers: "Accept: 'application/geo+json'",
    checkSent:
      "expect(new URL(requests[0].url).searchParams.get('key')).toBe('secret');",
    pageSize: 50,
    path: 'this.at(id ? `${resource}/${encodeURIComponent(id)}` : resource)',
    all: `const found: RECORD[] = [];
    let path: string | null = this.at(resource, { limit: '50' });
    while (path) {
      const response = await this.send('GET', path);
      const answer = (await response.json()) as { results: readonly RECORD[]; next: string | null };
      found.push(...answer.results);
      // Without our key, so nobody can read it in a log of answers.
      path = answer.next && \`\${answer.next.replace(ADDRESS, '')}&key=\${encodeURIComponent(this.reach.key)}\`;
    }
    return found;`,
    imports:
      "import type { GroundFeature, PlaceFeature } from './features';\nimport type { Position } from './formats';",
    members: `
  /** The best answer first. */
  geocode(text: string, language: string, near?: Position): Promise<readonly PlaceFeature[]> {
    return this.features('geocode', { text, language, ...(near && { near: near.join(',') }) });
  }

  /** What is closest to a point. */
  reverse(point: Position, language: string): Promise<readonly PlaceFeature[]> {
    return this.features('reverse', { point: point.join(','), language });
  }

  /** @param box west, south, east, north */
  ground(box: readonly [number, number, number, number]): Promise<readonly GroundFeature[]> {
    return this.features('ground', { box: box.join(',') });
  }

  private async features<T>(what: string, query: Readonly<Record<string, string>>): Promise<readonly T[]> {
    const response = await this.send('GET', this.at(what, query));
    return ((await response.json()) as { features: readonly T[] }).features;
  }

  private at(what: string, query: Readonly<Record<string, string>> = {}): string {
    return \`/\${this.market}/\${what}?\${new URLSearchParams({ ...query, key: this.reach.key })}\`;
  }
`,
    // They say when, not how long.
    waitFor:
      "Math.max(1000, Date.parse(response.headers.get('Retry-After') ?? '') - this.reach.now().getTime() || 0)",
    busyHeaders: "{ 'Retry-After': 'Mon, 09 Mar 2026 12:00:20 GMT' }",
    waited: '20000',
    problemType: '{ error_message?: string }',
    problem: 'answer.error_message',
    allowed: "url.searchParams.get('key') === DEMO_KEY",
    refusal: '{ error_message: message }',
    standInImports:
      "import { featureAt, findFeatures, groundIn } from './atlas';",
    routes: `const asked = (name: string) => (url.searchParams.get(name) ?? '').split(',').map(Number);
    // Streets are called what people there call them, whatever language somebody asks in.
    const language = shelf?.books(resource).world.language ?? 'en';
    const collection = (features: readonly object[]) => Response.json({ type: 'FeatureCollection', features });
    if (resource === 'geocode') return collection(findFeatures(url.searchParams.get('text') ?? '', asked('near'), language));
    if (resource === 'reverse') return collection(featureAt(asked('point'), language));
    if (resource === 'ground') return collection(groundIn(asked('box'), language));`,
    page: `const from = Number(url.searchParams.get('from') ?? 0);
  const end = from + Number(url.searchParams.get('limit') ?? 50);
  const next = new URL(url);
  next.searchParams.delete('key');
  next.searchParams.set('from', String(end));
  return Response.json({ results: rows.slice(from, end), next: end < rows.length ? next : null });`,
    emptyPage: 'Response.json({ results: [], next: null })',
  },
  tests: `
  it('never sees its own key in an answer', async () => {
    const next = 'https://maps.invalid/v3/harbour/places?from=50';
    const { account, requests } = setup(
      Response.json({ results: [], next }),
      Response.json({ results: [], next: null }),
    );

    await account.all('places');

    expect(requests[1].url).toBe(\`\${next}&key=secret\`);
  });
`,
  extra: {
    index: "export type { GroundFeature, PlaceFeature } from './lib/features';",
    files: {
      'lib/features.ts': `import type { Position } from './formats';

/** A place, as GeoJSON writes it. */
export interface PlaceFeature {
  readonly type: 'Feature';
  readonly id: string;
  /** West, south, east, north. Only for what is more than a point. */
  readonly bbox?: readonly [number, number, number, number];
  readonly geometry: { readonly type: 'Point'; readonly coordinates: Position };
  readonly properties: { readonly label: string };
}

/** Something to draw. The line around an area ends where it starts. */
export interface GroundFeature {
  readonly type: 'Feature';
  readonly geometry:
    | { readonly type: 'Polygon'; readonly coordinates: readonly [readonly Position[]] }
    | { readonly type: 'LineString'; readonly coordinates: readonly Position[] };
  readonly properties: {
    readonly class: 'boundary' | 'water' | 'green' | 'highway';
    readonly name: string;
  };
}
`,
      'lib/atlas.ts': `import { CITIES, City, WorldShape, boundsOfCity, shapesOf, streetsOf } from '@marketplace/sources/made-up/world';
import { Bounds, distanceBetween } from '@marketplace/toolkit/geometry';
import type { GroundFeature, PlaceFeature } from './features';
import { fromPosition, toPosition } from './formats';

const MOST_ANSWERS = 8;
/** In meters. Further out there is only water. */
const NEARBY = 12_000;
/** In degrees. A map that shows more than this has no room for streets. */
const STREETS_UP_TO = 0.6;
const CLASSES = { district: 'boundary', water: 'water', park: 'green', road: 'highway' } as const;

/** The made-up cities and their streets, for the stand-in. */
export function findFeatures(text: string, [longitude, latitude]: readonly number[], language: string): readonly PlaceFeature[] {
  const words = text.toLowerCase().split(/[\\s,]+/).filter(Boolean);
  if (!words.length) return [];
  const found = [...CITIES.map(cityFeature), ...CITIES.flatMap((city) => streetFeatures(city, language))].filter(({ properties }) => {
    const own = properties.label.toLowerCase().split(/[\\s,]+/);
    return words.every((word) => own.some((one) => one.startsWith(word)));
  });
  return (latitude === undefined ? found : closestFirst(found, [longitude, latitude])).slice(0, MOST_ANSWERS);
}

export function featureAt([longitude, latitude]: readonly number[], language: string): readonly PlaceFeature[] {
  const [city] = closestFirst(CITIES.map(cityFeature), [longitude, latitude]);
  if (distanceTo(city, [longitude, latitude]) > NEARBY) return [];
  return closestFirst(CITIES.flatMap((one) => streetFeatures(one, language)), [longitude, latitude]).slice(0, 1);
}

export function groundIn([west, south, east, north]: readonly number[], language: string): readonly GroundFeature[] {
  const isFar = north - south > STREETS_UP_TO;
  return CITIES.filter((city) => overlap(boundsOfCity(city), { west, south, east, north }))
    .flatMap((city) => shapesOf(city, language))
    .filter(({ kind }) => !isFar || kind === 'district' || kind === 'water')
    .map(groundFeature);
}

function cityFeature(city: City): PlaceFeature {
  const { north, south, east, west } = boundsOfCity(city);
  return {
    type: 'Feature',
    id: \`place.\${city.name}\`,
    bbox: [west, south, east, north],
    geometry: { type: 'Point', coordinates: toPosition(city.coordinates) },
    properties: { label: \`\${city.name}, \${city.country}\` },
  };
}

const streetFeatures = (city: City, language: string) =>
  streetsOf(city, language).map(
    ({ name, points }): PlaceFeature => ({
      type: 'Feature',
      id: \`street.\${city.name}.\${name}\`,
      geometry: { type: 'Point', coordinates: toPosition(points[1]) },
      properties: { label: \`\${name}, \${city.postalCode} \${city.name}\` },
    }),
  );

function groundFeature({ kind, name, points }: WorldShape): GroundFeature {
  const line = points.map(toPosition);
  return {
    type: 'Feature',
    geometry:
      kind === 'road'
        ? { type: 'LineString', coordinates: line }
        : { type: 'Polygon', coordinates: [[...line, line[0]]] },
    properties: { class: CLASSES[kind], name },
  };
}

type Point = PlaceFeature['geometry']['coordinates'];

const distanceTo = ({ geometry }: PlaceFeature, point: Point) =>
  distanceBetween(fromPosition(geometry.coordinates), fromPosition(point));

const closestFirst = (all: readonly PlaceFeature[], point: Point) =>
  all.toSorted((one, other) => distanceTo(one, point) - distanceTo(other, point));

const overlap = (one: Bounds, other: Bounds) =>
  one.north >= other.south && one.south <= other.north && one.east >= other.west && one.west <= other.east;
`,
    },
  },
  resources: [
    {
      entity: 'address',
      path: 'places',
      record: 'SavedPlace',
      prefix: 'pl_',
      about: 'An address somebody saved.',
      big: true,
      renames: {
        label: 'nickname',
        userId: 'owner_ref',
        userName: 'owner_name',
        recipient: 'addressee',
        street: 'line_1',
        extra: 'line_2',
        postalCode: 'postcode',
        city: 'locality',
        country: 'country_code',
        phone: 'contact_phone',
        coordinates: 'position',
        use: 'purpose',
        preferred: 'is_default',
        instructions: 'courier_note',
      },
      values: {
        use: {
          delivery: 'SHIP_TO',
          billing: 'BILL_TO',
          pickup: 'COLLECT_FROM',
        },
      },
      over: 'world.addresses',
      item: 'address',
      idOf: '`pl_${ownNumber(address.id)}`',
      weights: { use: { delivery: 8, billing: 2, pickup: 1 } },
      seed: {
        label: 'address.label',
        userId: 'address.userId',
        recipient: "world.nameOf('user', address.userId) ?? address.label",
        street: 'address.street',
        postalCode: 'address.city.postalCode',
        city: 'address.city.name',
        country: 'address.city.country',
        coordinates: 'address.city.coordinates',
      },
    },
  ],
};
