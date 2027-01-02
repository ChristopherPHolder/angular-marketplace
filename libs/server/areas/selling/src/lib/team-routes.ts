import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import {
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';
import {
  Conflict,
  NotFound,
  NotPossible,
  answerOf,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaMarket,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  onlyWith,
  signedIn,
} from '@marketplace/server/session';
import {
  checkMayChange,
  checkMayEdit,
  checkMayGive,
  checkName,
  memberOf,
  roleOf,
  withRole,
} from './team-rules';

const MOST_MEMBERS = 200;
const MOST_ROLES = 20;

const id = textUpTo(200);
const words = textUpTo(80, 1);
const email = textUpTo(254).check(
  Schema.isPattern(
    /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
  ),
);
const RoleBody = Schema.Struct({
  name: words,
  permissions: Schema.Array(id).check(Schema.isMaxLength(200)),
});

const one = { ...inMarket, id: Schema.String };
const member = answerOf<CompanyMember>();
const role = answerOf<CompanyRole>();

const TeamApi = HttpApi.make('team').add(
  HttpApiGroup.make('team')
    .add(
      HttpApiEndpoint.post('invite', '/members', {
        params: inMarket,
        payload: Schema.Struct({ name: words, email, roleId: id }),
        success: member.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }).annotate(
        Does,
        'Invites somebody to the team of the shop, with a role',
      ),
      HttpApiEndpoint.put('giveRole', '/members/:id', {
        params: one,
        payload: Schema.Struct({ roleId: id }),
        success: member,
        error: refusals,
      }).annotate(Does, 'Gives somebody in the team another role'),
      HttpApiEndpoint.delete('removeMember', '/members/:id', {
        params: one,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Removes somebody from the team'),
      HttpApiEndpoint.post('addRole', '/roles', {
        params: inMarket,
        payload: RoleBody,
        success: role.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }).annotate(Does, 'Adds a role, with what it may do'),
      HttpApiEndpoint.put('changeRole', '/roles/:id', {
        params: one,
        payload: RoleBody,
        success: role,
        error: refusals,
      }).annotate(Does, 'Changes what a role may do'),
      HttpApiEndpoint.delete('removeRole', '/roles/:id', {
        params: one,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Removes a role'),
    )
    .annotateEndpoints(Access, onlyWith('selling.team.manage'))
    .add(
      HttpApiEndpoint.get('look', '/', {
        params: inMarket,
        success: answerOf<CompanyTeam>(),
        error: refusals,
      })
        .annotate(
          Does,
          'Who is in the team of the shop, the roles, and what each may do',
        )
        .annotate(Access, onlyWith('selling.team.view')),
    )
    .prefix(`${areaPath('selling')}/team`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(TeamApi, 'team', (all) =>
  all
    .handle('look', () => Effect.map(ownShop, ({ team }) => team))
    .handle(
      'invite',
      Effect.fnUntraced(function* ({ payload }) {
        const { market, shopId, teams, team } = yield* ownShop;
        yield* checkMayGive(yield* roleOf(team, payload.roleId));
        const email = payload.email.trim().toLowerCase();
        if (team.members.some((one) => one.email === email)) {
          return yield* new Conflict({ message: 'They work here already' });
        }
        if (team.members.length >= MOST_MEMBERS) {
          return yield* new Conflict({
            message: 'There is no place for more people',
          });
        }
        const member = yield* teams.invite(shopId, { ...payload, email });
        if (member.personId) {
          const { user } = yield* signedIn;
          yield* market.people.tell(member.personId, {
            topic: 'team.invited',
            text: '{name} asked you to work for {shop}. Choose it under “Who do you act for?”',
            values: { name: user.name, shop: user.organization ?? '' },
            link: 'account/access/choose-a-company',
          });
        }
        return member;
      }),
    )
    .handle(
      'giveRole',
      Effect.fnUntraced(function* ({ params, payload: { roleId } }) {
        const { market, shopId, teams, team } = yield* ownShop;
        const member = yield* memberOf(team, params.id);
        yield* checkMayChange(team, member);
        yield* checkMayGive(yield* roleOf(team, roleId));
        yield* teams.giveRole(shopId, member.id, roleId);
        yield* signOut(market, shopId, [member]);
        return { ...member, roleId };
      }),
    )
    .handle(
      'removeMember',
      Effect.fnUntraced(function* ({ params }) {
        const { market, shopId, teams, team } = yield* ownShop;
        const member = yield* memberOf(team, params.id);
        yield* checkMayChange(team, member);
        yield* teams.remove(shopId, member.id);
        yield* signOut(market, shopId, [member]);
      }),
    )
    .handle(
      'addRole',
      Effect.fnUntraced(function* ({ payload: { name, ...asked } }) {
        const { shopId, teams, team } = yield* ownShop;
        if (team.roles.length >= MOST_ROLES) {
          return yield* new Conflict({ message: 'There are too many roles' });
        }
        const permissions = complete(asked.permissions);
        yield* checkMayGive({ permissions });
        yield* checkName(team, name);
        return yield* teams.saveRole(shopId, { name, permissions });
      }),
    )
    .handle(
      'changeRole',
      Effect.fnUntraced(function* ({ params, payload: { name, ...asked } }) {
        const { market, shopId, teams, team } = yield* ownShop;
        const before = yield* roleOf(team, params.id);
        const permissions = complete(asked.permissions);
        yield* checkMayEdit(team, before);
        yield* checkMayGive({ permissions });
        yield* checkName(team, name, before.id);
        const after = yield* teams.saveRole(shopId, {
          id: before.id,
          name,
          permissions,
        });
        if (permissions.join() !== before.permissions.join()) {
          yield* signOut(market, shopId, withRole(team, before.id));
        }
        return after;
      }),
    )
    .handle(
      'removeRole',
      Effect.fnUntraced(function* ({ params }) {
        const { shopId, teams, team } = yield* ownShop;
        const before = yield* roleOf(team, params.id);
        yield* checkMayEdit(team, before);
        if (withRole(team, before.id).length) {
          return yield* new Conflict({
            message: 'Give its people another role first',
          });
        }
        yield* teams.removeRole(shopId, before.id);
      }),
    ),
);

/** `/team`: who works in the shop of whoever asks, and what they may do there. */
export const teamRoutes = routesOf(TeamApi).pipe(Layer.provide(handlers));

const ownShop = Effect.gen(function* () {
  const market = yield* CurrentAreaMarket;
  const { sellerId: shopId } = yield* CurrentVisitor;
  const { teams } = market.people.companies ?? {};
  if (!teams) {
    return yield* new NotPossible({
      message: 'Somebody else keeps the teams here',
    });
  }
  const team = shopId ? yield* teams.find(shopId) : undefined;
  if (!shopId || !team) {
    return yield* new NotFound({ message: 'You act for no shop' });
  }
  return { market, shopId, teams, team };
});

/** What they may no longer do doesn't stay open. */
const signOut = (
  { people }: AreaMarket,
  shopId: string,
  members: readonly CompanyMember[],
) =>
  Effect.forEach(
    members,
    ({ personId }) =>
      personId ? people.signOut(personId, shopId) : Effect.void,
    { discard: true },
  );

/** Whoever changes something also sees it. */
const complete = (permissions: readonly string[]): readonly string[] =>
  [
    ...new Set(
      permissions.flatMap((one) =>
        one.endsWith('.manage') ? [one.replace(/manage$/, 'view'), one] : [one],
      ),
    ),
  ].sort();
