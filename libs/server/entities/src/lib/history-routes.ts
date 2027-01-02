import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  BodyLimit,
  KB,
  NotFound,
  anyFields,
  maybe,
  noAccess,
  oneOf,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  Visitor,
  whenSignedIn,
} from '@marketplace/server/session';
import { HistoryEntry, InMarket } from '@marketplace/server/open-market';
import { entityInAddress, openEntity, visibleItem } from './entity-routes';

/** What a browser gets: nothing about who works here, unless they do as well. */
const ShownEntry = Schema.Struct({
  id: Schema.String,
  at: Schema.String,
  kind: Schema.String,
  side: maybe(Schema.String),
  personId: maybe(Schema.String),
  personName: maybe(Schema.String),
  changes: maybe(Schema.Array(anyFields)),
  text: maybe(Schema.String),
  isMine: Schema.Boolean,
});

const HistoryApi = HttpApi.make('history').add(
  HttpApiGroup.make('history')
    .add(
      HttpApiEndpoint.get('all', '/:entities/:id', {
        params: entityInAddress,
        success: Schema.Struct({ items: Schema.Array(ShownEntry) }),
        error: refusals,
      }).annotate(
        Does,
        'What happened to one record, and what people wrote about it',
      ),
      HttpApiEndpoint.post('write', '/:entities/:id', {
        params: entityInAddress,
        payload: Schema.Struct({
          kind: oneOf(['said', 'noted']),
          text: textUpTo(4000, 1),
        }),
        success: ShownEntry.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(
          Does,
          'Writes a message to the other side of an order or a case (`said`), or a note only colleagues see (`noted`)',
        )
        .annotate(BodyLimit, 16 * KB),
      HttpApiEndpoint.delete('forget', '/:entities/:id/:entry', {
        params: { ...entityInAddress, entry: Schema.String },
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Removes something the person wrote'),
    )
    .prefix('/api/markets/:market/history')
    .annotateEndpoints(Access, whenSignedIn)
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(HistoryApi, 'history', (all) =>
  all
    .handle(
      'all',
      Effect.fnUntraced(function* ({ params }) {
        const { kind, item, access, visitor, market } =
          yield* openFollowed(params);
        const side = yield* access.sideOf(item);
        const hidden = yield* access.hiddenFields(item);
        const items = (yield* market.history.of(kind, item.id))
          .filter(
            (one) => one.kind !== 'noted' || isOfSameSide(one, side, visitor),
          )
          .map((one) => show(one, visitor, access.seesAll, hidden));
        return {
          items: items.filter(({ changes }) => !changes || changes.length),
        };
      }),
    )
    .handle(
      'write',
      Effect.fnUntraced(function* ({ params, payload }) {
        const { kind, item, access, visitor, market } =
          yield* openFollowed(params);
        const side = yield* access.sideOf(item);
        if (!side) return yield* noAccess();
        const written = yield* market.history.wrote(
          payload.kind,
          { kind, item, visitor, side },
          payload.text.trim(),
        );
        return show(written, visitor, access.seesAll, []);
      }),
    )
    .handle(
      'forget',
      Effect.fnUntraced(function* ({ params }) {
        const { kind, item, visitor, market } = yield* openFollowed(params);
        const note = (yield* market.history.of(kind, item.id)).find(
          ({ id }) => id === params.entry,
        );
        // What both sides read stays, or nobody could rely on it.
        if (note?.kind !== 'noted' || note.personId !== visitor.user?.id) {
          return yield* new NotFound();
        }
        yield* market.history.forget(note.id);
      }),
    ),
);

/**
 * `/:entities/:id`: what happened to one thing, and what people wrote about it.
 * Only for the two sides and for staff, also where everybody sees the thing.
 */
export const historyRoutes = routesOf(HistoryApi).pipe(Layer.provide(handlers));

const openFollowed = Effect.fnUntraced(function* (address: {
  readonly entities: string;
  readonly id: string;
}) {
  const opened = yield* openEntity(address.entities);
  const { data, kind, access } = opened;
  const item = yield* visibleItem(data, kind, address.id, access);
  if (!(yield* access.canFollow(item))) return yield* new NotFound();
  return { ...opened, item };
});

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
): typeof ShownEntry.Type {
  const isMine = personId !== undefined && personId === visitor.user?.id;
  const isNamed = isStaff || isMine || side !== 'staff';
  return {
    id,
    at,
    kind,
    side,
    ...(isNamed ? { personId, personName } : {}),
    changes: changes
      ?.filter(({ field }) => !hidden.includes(field))
      .map((change) => ({ ...change })),
    text,
    isMine,
  };
}
