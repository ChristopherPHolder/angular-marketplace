import { Request, Router } from 'express';
import { Page, fromQueryParams } from '@marketplace/core/api/util';
import { SourceFacts } from '@marketplace/core/sources/util';
import { answer, HttpError } from '../http/http-error';
import { readBody } from '../http/read';
import { Visitor } from '../session/visitor';
import { EntityAccess, Item } from './entity-access';
import { ENTITY_RULES, KIND_BY_PLURAL } from './entity-rules';
import { MarketData } from './market-data';

const PAGE_SIZE = 24;
const IDS_AT_ONCE = 100;

/** Something was made or changed, for whoever wants to tell people about it. */
export interface EntityChange {
  readonly market: string;
  readonly kind: string;
  readonly item: Item;
  readonly before?: Item;
  readonly visitor: Visitor;
}

export interface EntityRoutesOptions {
  readonly market: string;
  readonly facts: SourceFacts;
  readonly data: MarketData;
  readonly visitorOf: (request: Request) => Visitor;
  readonly onChange?: (change: EntityChange) => void;
}

/** `/:entities` and `/:entities/:id`, the same for all of them. */
export function entityRoutes(options: EntityRoutesOptions): Router {
  const { market, facts, data, visitorOf, onChange } = options;
  const routes = Router();

  routes.param('entities', (_request, _response, next, plural: string) =>
    next(
      KIND_BY_PLURAL.has(plural)
        ? undefined
        : new HttpError(404, "This doesn't exist"),
    ),
  );

  routes.get(
    '/:entities',
    answer(async (request, response) => {
      const { kind, access } = open(request);
      access.checkRead();
      if (typeof request.query['ids'] === 'string') {
        const ids = request.query['ids'].split(',').slice(0, IDS_AT_ONCE);
        response.json(await showAll(access, await data.find(kind, ids)));
        return;
      }
      const {
        page = 1,
        pageSize = PAGE_SIZE,
        ...wanted
      } = fromQueryParams(request.query);
      const category = await categoryPath(wanted.filters?.['categoryId']);
      const all = await data.all(kind, wanted, { ...facts, category });
      const visible = await filterAsync(all, (item) => access.canSee(item));
      const start = (page - 1) * pageSize;
      const found: Page<Item> = {
        items: await showAll(access, visible.slice(start, start + pageSize)),
        total: visible.length,
        page,
        pageSize,
      };
      response.json(found);
    }),
  );

  routes.get(
    '/:entities/:id',
    answer(async (request, response) => {
      const { kind, access } = open(request);
      access.checkRead();
      const item = await visibleItem(kind, request.params['id'], access);
      response.json(await access.show(item));
    }),
  );

  routes.post(
    '/:entities',
    answer(async (request, response) => {
      const { kind, access, visitor } = open(request);
      access.checkCreate();
      const draft = readBody(request.body);
      const signed = access.sign(draft, await sellerOf(draft['listingId']));
      const category = await categoryPath(signed['categoryId']);
      const item = await data.create(kind, signed, { ...facts, category });
      onChange?.({ market, kind, item, visitor });
      response.status(201).json(await access.show(item));
    }),
  );

  routes.put(
    '/:entities/:id',
    answer(async (request, response) => {
      const { kind, access, visitor } = open(request);
      const before = await visibleItem(kind, request.params['id'], access);
      const changes = readBody(request.body);
      await access.checkChange(before, changes);
      const item = await data.change(kind, before.id, access.clean(changes));
      onChange?.({ market, kind, item, before, visitor });
      response.json(await access.show(item));
    }),
  );

  routes.delete(
    '/:entities/:id',
    answer(async (request, response) => {
      const { kind, access } = open(request);
      const item = await visibleItem(kind, request.params['id'], access);
      await access.checkChange(item, {});
      await data.remove(kind, item.id);
      response.status(204).end();
    }),
  );

  return routes;

  function open(request: Request) {
    const kind = KIND_BY_PLURAL.get(request.params['entities']) as string;
    const visitor = visitorOf(request);
    const accessTo = (one: string): EntityAccess =>
      new EntityAccess(ENTITY_RULES[one], visitor, async (orderId) => {
        const [order] = await data.find('order', [orderId]);
        return order ? accessTo('order').canSee(order) : false;
      });
    return { kind, visitor, access: accessTo(kind) };
  }

  /** Somebody who may not see it hears the same as when it doesn't exist. */
  async function visibleItem(kind: string, id: string, access: EntityAccess) {
    const item = await data.findOne(kind, id);
    if (await access.canSee(item)) return item;
    throw new HttpError(404, "This doesn't exist");
  }

  async function sellerOf(listingId: unknown): Promise<string | undefined> {
    if (typeof listingId !== 'string') return undefined;
    const listing = await data.findOne('listing', listingId);
    return listing['sellerId'] as string | undefined;
  }

  /** A market can take each category from another source, and names it by its path. */
  async function categoryPath(id: unknown): Promise<string | undefined> {
    if (typeof id !== 'string') return undefined;
    const [category] = await data.find('category', [id]);
    return category?.['path'] as string | undefined;
  }
}

async function showAll(access: EntityAccess, items: readonly Item[]) {
  const visible = await filterAsync(items, (item) => access.canSee(item));
  return Promise.all(visible.map((item) => access.show(item)));
}

async function filterAsync<T>(
  items: readonly T[],
  isWanted: (item: T) => Promise<boolean>,
): Promise<T[]> {
  const wanted = await Promise.all(items.map(isWanted));
  return items.filter((_, index) => wanted[index]);
}
