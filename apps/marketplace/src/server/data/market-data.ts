import { DataSource, ListRequest, Page } from '@marketplace/core/api/util';
import {
  Combined,
  SourceDefinition,
  SourceRegistry,
  combine,
} from '@marketplace/core/sources/data-access';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  SourceFacts,
  SourceRoutes,
  chooseSource,
} from '@marketplace/core/sources/util';
import { HttpError } from '../http/http-error';
import { Body } from '../http/schemas';
import { familyOf } from './category-tree';
import { Item } from './entity-access';

export type ItemSource = DataSource<Item, Body>;

/** More than any demo has. A real shop would ask its index instead. */
const MOST = 2000;
const PAGE = 100;

/** Everything one market knows, wherever it comes from. */
export class MarketData {
  private readonly registry: SourceRegistry;
  /** What was seen last, for when a source doesn't answer. */
  private readonly lastKnown = new Map<string, Item>();

  constructor(
    definitions: readonly SourceDefinition[],
    private readonly routes: SourceRoutes,
    private readonly report: ErrorReporter['report'],
    private readonly timeout = 2000,
  ) {
    this.registry = new SourceRegistry(definitions, { timeout, report });
  }

  /** Who answers questions that aren't about one kind of thing, such as a search. */
  service<Contract>(kind: string, facts?: SourceFacts): Contract | undefined {
    return this.routes[kind]
      ? this.registry.choose<Contract>(kind, this.routes, facts).implementation
      : undefined;
  }

  /** Who is asked about something, such as `['dealer-feed', 'demo']`. */
  sourcesFor(kind: string): readonly string[] {
    return this.sourcesOf(kind, {});
  }

  /** From every source of this market together, and in one order. */
  async all(
    kind: string,
    request: ListRequest = {},
    facts: SourceFacts = {},
  ): Promise<readonly Item[]> {
    const { categoryId, ...filters } = request.filters ?? {};
    if (kind === 'listing' && categoryId) {
      // Sources only compare. They don't know what is below a category.
      const family = familyOf(await this.all('category'), categoryId);
      if (family.size > 1) {
        const all = await this.all(kind, { ...request, filters }, facts);
        return all.filter((item) => family.has(item['categoryId'] as string));
      }
    }
    const answer = await combine(
      this.sourcesOf(kind, facts).map((source) => ({
        source,
        load: () => this.everyPage(kind, source, request),
        lastKnown: () => this.knownFrom(kind, source),
      })),
      {
        kind,
        report: (error, what) => console.error(`[source] ${what}`, error),
      },
    );
    this.remember(kind, answer);
    const items = await this.withoutForeign(kind, answer.items, facts);
    return request.sort && this.sourcesOf(kind, facts).length > 1
      ? sortItems(items, request.sort)
      : items;
  }

  /**
   * The entry in the market's catalog that a category is about, such as
   * `tractor`. That is how a market names it when it takes it from another source.
   */
  async catalogNameOf(categoryId: unknown): Promise<string | undefined> {
    if (typeof categoryId !== 'string') return undefined;
    const [category] = await this.find('category', [categoryId]);
    return category && catalogName(category);
  }

  /** In the order asked for. What doesn't exist, or nobody answers for, is left out. */
  async find(kind: string, ids: readonly string[]): Promise<readonly Item[]> {
    return (await this.load(kind, ids)).items;
  }

  async findOne(kind: string, id: string): Promise<Item> {
    const { items, missing } = await this.load(kind, [id]);
    if (items[0]) return items[0];
    // Not the same: with one of them it helps to come back later.
    throw missing.length
      ? new HttpError(503, "We can't reach this right now")
      : new HttpError(404, "This doesn't exist");
  }

  create(kind: string, draft: Body, facts?: SourceFacts): Promise<Item> {
    const found = this.registry.choose<ItemSource>(kind, this.routes, facts);
    return found.implementation.create(draft);
  }

  /** Only the source something came from can change it. */
  change(kind: string, sourceId: string, changes: Body): Promise<Item> {
    const { id, implementation } = this.registry.owner<ItemSource>(
      kind,
      sourceId,
    );
    return implementation.change(id, changes);
  }

  async remove(kind: string, sourceId: string): Promise<void> {
    const { id, implementation } = this.registry.owner<ItemSource>(
      kind,
      sourceId,
    );
    await implementation.remove(id);
    this.lastKnown.delete(`${kind} ${sourceId}`);
  }

  private async load(
    kind: string,
    ids: readonly string[],
  ): Promise<Combined<Item>> {
    const answer = await this.registry.loadMany<ItemSource, Item>(
      kind,
      ids.filter((id) => this.canAnswerFor(kind, id)),
      (source, ownIds) => source.find(ownIds),
      (id) => this.lastKnown.get(`${kind} ${id}`),
    );
    this.remember(kind, answer);
    return answer;
  }

  private sourcesOf(kind: string, facts: SourceFacts): readonly string[] {
    const routes = this.routes[kind] ?? [];
    const possible = routes.filter(({ for: wanted = {} }) =>
      Object.entries(wanted).every(([fact, value]) => {
        const given = facts[fact as keyof SourceFacts];
        // Without a category, the answer can come from any of them.
        return given === undefined || given === value;
      }),
    );
    const first = facts.category ? possible.slice(0, 1) : possible;
    return [...new Set(first.map(({ use }) => use))];
  }

  /**
   * A system can know more than it is asked for here. If tractors come from
   * the dealers, their trailers and other people's tractors stay out.
   */
  private async withoutForeign(
    kind: string,
    items: readonly Item[],
    facts: SourceFacts,
  ): Promise<readonly Item[]> {
    const routes = this.routes[kind] ?? [];
    if (facts.category || !routes.some((route) => route.for?.category)) {
      return items;
    }
    const names = new Map(
      (await this.all('category')).map((one) => [one.id, catalogName(one)]),
    );
    return items.filter((item) => {
      const category = names.get(item['categoryId'] as string);
      // Nobody can say where it belongs, so it isn't in the wrong place either.
      if (!category) return true;
      const source = chooseSource(routes, { ...facts, category });
      return item.id.startsWith(`${source}:`);
    });
  }

  private canAnswerFor(kind: string, id: string): boolean {
    const source = id.slice(0, id.indexOf(':'));
    return (this.routes[kind] ?? []).some(({ use }) => use === source);
  }

  private async everyPage(
    kind: string,
    source: string,
    request: ListRequest,
  ): Promise<readonly Item[]> {
    const { implementation } = this.registry.choose<ItemSource>(kind, {
      [kind]: [{ use: source }],
    });
    const items: Item[] = [];
    let answer: Page<Item>;
    let page = 1;
    do {
      answer = await implementation.list({ ...request, page, pageSize: PAGE });
      items.push(...answer.items);
      page++;
    } while (
      answer.items.length > 0 &&
      items.length < Math.min(answer.total, MOST)
    );
    return items;
  }

  private remember(kind: string, { items }: Combined<Item>): void {
    for (const item of items) this.lastKnown.set(`${kind} ${item.id}`, item);
  }

  private knownFrom(kind: string, source: string): Item[] | undefined {
    const start = `${kind} ${source}:`;
    const known = [...this.lastKnown]
      .filter(([key]) => key.startsWith(start))
      .map(([, item]) => item);
    return known.length ? known : undefined;
  }
}

/** Nothing for a category that mixes several of them. */
function catalogName({ types }: Item): string | undefined {
  return Array.isArray(types) && types.length === 1 ? types[0] : undefined;
}

/** By a field, or by `-field` for the highest first. */
export function sortItems(items: readonly Item[], sort: string): Item[] {
  const field = sort.replace(/^-/, '');
  const direction = sort.startsWith('-') ? -1 : 1;
  return items.toSorted(
    (a, b) => direction * compare(valueOf(a[field]), valueOf(b[field])),
  );
}

/** Such as the amount of a price. */
function valueOf(value: unknown): string | number {
  if (typeof value === 'number' || typeof value === 'string') return value;
  const amount = (value as { amount?: unknown } | null | undefined)?.amount;
  return typeof amount === 'number' ? amount : '';
}

function compare(a: string | number, b: string | number): number {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a).localeCompare(String(b));
}
