import { FastifyPluginAsync } from 'fastify';
import { EntityAddress, openEntity, visibleItem } from '../data/entity-routes';
import { Item } from '../data/entity-access';
import { KIND_BY_PLURAL } from '../data/entity-rules';
import { HttpError } from '../http/http-error';
import { anyObject, nothing, sourceId } from '../http/schemas';
import { Visitor, signedInOnly } from '../session/visitor';
import { HistoryEntry } from './history';

/** What a browser gets: nothing about who works here, unless they do as well. */
interface ShownEntry
  extends Pick<
    HistoryEntry,
    | 'id'
    | 'at'
    | 'kind'
    | 'side'
    | 'personId'
    | 'personName'
    | 'changes'
    | 'text'
  > {
  readonly isMine: boolean;
}

interface Written {
  readonly kind: 'said' | 'noted';
  readonly text: string;
}

const text = { type: 'string' } as const;
const entry = {
  type: 'object',
  properties: {
    id: text,
    at: text,
    kind: text,
    side: text,
    personId: text,
    personName: text,
    changes: { type: 'array', items: anyObject },
    text,
    isMine: { type: 'boolean' },
  },
} as const;
const params = {
  type: 'object',
  properties: {
    entities: { type: 'string', enum: [...KIND_BY_PLURAL.keys()] },
    id: sourceId,
  },
} as const;

/**
 * `/:entities/:id`: what happened to one thing, and what people wrote about it.
 * Only for the two sides and for staff, also where everybody sees the thing.
 */
export const historyRoutes: FastifyPluginAsync = async (app) => {
  app.addHook('onRequest', signedInOnly);

  app.get<{ Params: EntityAddress }>(
    '/:entities/:id',
    {
      schema: {
        params,
        response: {
          200: {
            type: 'object',
            properties: { items: { type: 'array', items: entry } },
          },
        },
      },
    },
    async (request) => {
      const { kind, access, visitor, market, data } = openEntity(request);
      const item = await followedItem(data, kind, request.params.id, access);
      const side = await access.sideOf(item);
      const hidden = await access.hiddenFields(item);
      const items = market.history
        .of(kind, item.id)
        .filter(
          (one) => one.kind !== 'noted' || isOfSameSide(one, side, visitor),
        )
        .map((one) => show(one, visitor, access.seesAll, hidden));
      return {
        items: items.filter(({ changes }) => !changes || changes.length),
      };
    },
  );

  app.post<{ Params: EntityAddress; Body: Written }>(
    '/:entities/:id',
    {
      bodyLimit: 16 * 1024,
      schema: {
        params,
        body: {
          type: 'object',
          required: ['kind', 'text'],
          properties: {
            kind: { type: 'string', enum: ['said', 'noted'] },
            text: { type: 'string', minLength: 1, maxLength: 4000 },
          },
        },
        response: { 201: entry },
      },
    },
    async (request, reply) => {
      const { kind, access, visitor, market, data } = openEntity(request);
      const item = await followedItem(data, kind, request.params.id, access);
      const side = await access.sideOf(item);
      if (!side) throw new HttpError(403, "You don't have access to this");
      const { body } = request;
      const written = market.history.wrote(
        body.kind,
        { kind, item, visitor, side },
        body.text.trim(),
      );
      return reply.code(201).send(show(written, visitor, access.seesAll, []));
    },
  );

  app.delete<{ Params: EntityAddress & { entry: string } }>(
    '/:entities/:id/:entry',
    { schema: { params, response: { 204: nothing } } },
    async (request, reply) => {
      const { kind, access, visitor, market, data } = openEntity(request);
      const item = await followedItem(data, kind, request.params.id, access);
      const note = market.history
        .of(kind, item.id)
        .find(({ id }) => id === request.params.entry);
      // What both sides read stays, or nobody could rely on it.
      if (note?.kind !== 'noted' || note.personId !== visitor.user?.id) {
        throw new HttpError(404, "This doesn't exist");
      }
      market.history.forget(note.id);
      reply.code(204);
    },
  );
};

async function followedItem(
  ...[data, kind, id, access]: [...Parameters<typeof visibleItem>]
): Promise<Item> {
  const item = await visibleItem(data, kind, id, access);
  if (await access.canFollow(item)) return item;
  throw new HttpError(404, "This doesn't exist");
}

/** A note is for the people it was written among. */
function isOfSameSide(
  note: HistoryEntry,
  side: HistoryEntry['side'],
  visitor: Visitor,
): boolean {
  if (note.side !== side) return false;
  if (side === 'seller') return note.sellerId === visitor.sellerId;
  return side === 'staff' || note.personId === visitor.user?.id;
}

function show(
  { id, at, kind, side, personId, personName, changes, text }: HistoryEntry,
  visitor: Visitor,
  isStaff: boolean,
  hidden: readonly string[],
): ShownEntry {
  const isMine = personId !== undefined && personId === visitor.user?.id;
  const isNamed = isStaff || isMine || side !== 'staff';
  return {
    id,
    at,
    kind,
    side,
    ...(isNamed ? { personId, personName } : {}),
    changes: changes?.filter(({ field }) => !hidden.includes(field)),
    text,
    isMine,
  };
}
