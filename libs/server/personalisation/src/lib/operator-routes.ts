import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { PersonalLayers, Subjects } from '@marketplace/core/configuration/util';
import {
  Body,
  BodyLimit,
  NotFound,
  answerOf,
  openFields,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  inMarket,
} from '@marketplace/server/open-market';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  onlyWith,
} from '@marketplace/server/session';
import { MarketBook, PersonalBook } from './personal-book';
import { SETTING_LIMIT, subject } from './setting-schemas';

const mayLook = onlyWith('operations.personalisation.view');
const mayChange = onlyWith('operations.personalisation.manage');

const aGroup = {
  ...inMarket,
  id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,40}$/)),
};
const aSetting = {
  ...inMarket,
  owner: Schema.String.check(
    Schema.isPattern(
      /^(market|group:[a-z0-9-]{1,40}|person:[A-Za-z0-9:_-]{1,80})$/,
    ),
  ),
  subject,
};

/** What is set, with people as a list. */
type Everything = Omit<MarketBook, 'people'> & {
  readonly people: readonly {
    readonly id: string;
    readonly values: Subjects;
  }[];
};

const OperatorApi = HttpApi.make('operator').add(
  HttpApiGroup.make('operator')
    .add(
      HttpApiEndpoint.get('all', '/', {
        params: inMarket,
        success: answerOf<Everything>(),
        error: refusals,
      })
        .annotate(
          Does,
          'The groups of people in a market, and what each group gets that others don’t',
        )
        .annotate(Access, mayLook),
      /** What one person ends up with, and from where. */
      HttpApiEndpoint.get('person', '/people/:id', {
        params: { ...inMarket, id: Schema.String },
        success: answerOf<PersonalLayers>(),
        error: refusals,
      })
        .annotate(Does, 'What one person gets, and from which group or choice')
        .annotate(Access, mayLook),
      HttpApiEndpoint.put('saveGroup', '/groups/:id', {
        params: aGroup,
        payload: Schema.Struct({
          label: textUpTo(60, 1),
          members: Schema.Array(textUpTo(80, 1)).check(
            Schema.isMaxLength(1000),
          ),
        }),
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Makes a group of people, or changes who is in it')
        .annotate(Access, mayChange),
      HttpApiEndpoint.delete('removeGroup', '/groups/:id', {
        params: aGroup,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Removes a group')
        .annotate(Access, mayChange),
      HttpApiEndpoint.put('set', '/settings/:owner/:subject', {
        params: aSetting,
        payload: openFields,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(
          Does,
          'Decides what a group or a person gets for a subject, such as their prices',
        )
        .annotate(Access, mayChange)
        .annotate(BodyLimit, SETTING_LIMIT),
      HttpApiEndpoint.delete('takeBack', '/settings/:owner/:subject', {
        params: aSetting,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Takes that back')
        .annotate(Access, mayChange),
    )
    .prefix('/api/markets/:market/personal/operator')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const noGroup = () => new NotFound({ message: "This group doesn't exist" });

/** For the audit log of the market. */
const note = Effect.fnUntraced(function* (did: string, toWhat: string) {
  const { audit } = yield* CurrentMarket;
  yield* audit.add(yield* CurrentVisitor, did, toWhat);
});

const handlers = HttpApiBuilder.group(
  OperatorApi,
  'operator',
  Effect.fnUntraced(function* (all) {
    const book = yield* PersonalBook;
    const write = Effect.fnUntraced(function* (
      { owner, subject }: { readonly owner: string; readonly subject: string },
      values?: Body,
    ) {
      const { name } = yield* CurrentMarket;
      if (!(yield* book.set(name, owner, subject, values))) {
        return yield* noGroup();
      }
      yield* note('Changed what people get', `${owner} ${subject}`);
    });
    return all
      .handle(
        'all',
        Effect.fnUntraced(function* () {
          const { name } = yield* CurrentMarket;
          const { groups, people, market } = yield* book.read(name);
          return {
            market,
            groups,
            people: [...people].map(([id, values]) => ({ id, values })),
          };
        }),
      )
      .handle(
        'person',
        Effect.fnUntraced(function* ({ params }) {
          const { name } = yield* CurrentMarket;
          return yield* book.layersFor(name, params.id);
        }),
      )
      .handle(
        'saveGroup',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { name } = yield* CurrentMarket;
          const { label, members } = payload;
          yield* book.saveGroup(name, {
            id: params.id,
            label,
            members: [...new Set(members)],
          });
          yield* note('Changed a group', label);
        }),
      )
      .handle(
        'removeGroup',
        Effect.fnUntraced(function* ({ params }) {
          const { name } = yield* CurrentMarket;
          if (!(yield* book.removeGroup(name, params.id))) {
            return yield* noGroup();
          }
          yield* note('Removed a group', params.id);
        }),
      )
      .handle('set', ({ params, payload }) => write(params, payload))
      .handle('takeBack', ({ params }) => write(params));
  }),
);

/** `/personal/operator`: the groups and what they get, for whoever runs a market. */
export const operatorRoutes = routesOf(OperatorApi).pipe(
  Layer.provide(handlers),
);
