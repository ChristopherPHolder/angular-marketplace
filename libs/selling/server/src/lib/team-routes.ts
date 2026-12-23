import { FastifyInstance, FastifyRequest } from 'fastify';
import {
  AuthenticationSource,
  TeamSource,
} from '@marketplace/core/authentication/contract';
import {
  CompanyInvitation,
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/authentication/util';
import { HttpError, anyObject, nothing } from '@marketplace/server/http';
import { AreaMarket, AreaPluginOptions } from '@marketplace/server/plugins';
import {
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';

const MOST_MEMBERS = 200;
const MOST_ROLES = 20;

const id = { type: 'string', maxLength: 200 } as const;
const words = { type: 'string', minLength: 1, maxLength: 80 } as const;
const bodyOf = (properties: Readonly<Record<string, object>>) => ({
  type: 'object',
  required: Object.keys(properties),
  properties,
  additionalProperties: false,
});

interface Shop {
  readonly market: AreaMarket;
  readonly shopId: string;
  readonly teams: TeamSource;
  readonly team: CompanyTeam;
}

/**
 * `/team`: who works in the shop of whoever asks, and what they may do there.
 * Nobody gives more than they have, and nobody changes what they do themselves.
 */
export function teamRoutes(
  app: FastifyInstance,
  { marketOf }: Pick<AreaPluginOptions, 'marketOf'>,
): void {
  const onRequest = {
    look: async ({ visitor }: FastifyRequest) =>
      requirePermission(visitor, 'selling.team.view'),
    change: async ({ visitor }: FastifyRequest) =>
      requirePermission(visitor, 'selling.team.manage'),
  };

  async function shopOf(request: FastifyRequest): Promise<Shop> {
    const market = marketOf(request);
    const { sellerId: shopId } = request.visitor;
    const teams =
      market.data.service<AuthenticationSource>('authentication')?.companies
        ?.teams;
    if (!teams) throw new HttpError(405, 'Somebody else keeps the teams here');
    const team = shopId ? await teams.find(shopId) : undefined;
    if (!shopId || !team) throw new HttpError(404, 'You act for no shop');
    return { market, shopId, teams, team };
  }

  app.get(
    '/team',
    { onRequest: onRequest.look, schema: { response: { 200: anyObject } } },
    async (request) => (await shopOf(request)).team,
  );

  app.post<{ Body: CompanyInvitation }>(
    '/team/members',
    {
      onRequest: onRequest.change,
      schema: {
        body: bodyOf({
          name: words,
          email: { type: 'string', format: 'email', maxLength: 254 },
          roleId: id,
        }),
        response: { 201: anyObject },
      },
    },
    async (request, reply) => {
      const { market, shopId, teams, team } = await shopOf(request);
      checkMayGive(request, roleOf(team, request.body.roleId));
      const email = request.body.email.trim().toLowerCase();
      if (team.members.some((one) => one.email === email)) {
        throw new HttpError(409, 'They work here already');
      }
      if (team.members.length >= MOST_MEMBERS) {
        throw new HttpError(409, 'There is no place for more people');
      }
      const member = await teams.invite(shopId, { ...request.body, email });
      if (member.personId) {
        const { user } = requireSignedIn(request.visitor);
        await market.people.tell(member.personId, {
          topic: 'team.invited',
          text: '{name} asked you to work for {shop}. Choose it under “Who do you act for?”',
          values: { name: user.name, shop: user.organization ?? '' },
        });
      }
      reply.code(201);
      return member;
    },
  );

  app.put<{ Params: { id: string }; Body: { roleId: string } }>(
    '/team/members/:id',
    {
      onRequest: onRequest.change,
      schema: { body: bodyOf({ roleId: id }), response: { 200: anyObject } },
    },
    async (request) => {
      const { market, shopId, teams, team } = await shopOf(request);
      const member = memberOf(team, request.params.id);
      const { roleId } = request.body;
      checkMayChange(request, team, member);
      checkMayGive(request, roleOf(team, roleId));
      await teams.giveRole(shopId, member.id, roleId);
      signOut(market, shopId, [member]);
      return { ...member, roleId };
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/team/members/:id',
    { onRequest: onRequest.change, schema: { response: { 204: nothing } } },
    async (request, reply) => {
      const { market, shopId, teams, team } = await shopOf(request);
      const member = memberOf(team, request.params.id);
      checkMayChange(request, team, member);
      await teams.remove(shopId, member.id);
      signOut(market, shopId, [member]);
      reply.code(204);
    },
  );

  const role = bodyOf({
    name: words,
    permissions: { type: 'array', maxItems: 200, items: id },
  });
  type RoleBody = Pick<CompanyRole, 'name' | 'permissions'>;

  app.post<{ Body: RoleBody }>(
    '/team/roles',
    {
      onRequest: onRequest.change,
      schema: { body: role, response: { 201: anyObject } },
    },
    async (request, reply) => {
      const { shopId, teams, team } = await shopOf(request);
      if (team.roles.length >= MOST_ROLES) {
        throw new HttpError(409, 'There are too many roles');
      }
      const permissions = complete(request.body.permissions);
      checkMayGive(request, { permissions });
      checkName(team, request.body.name);
      reply.code(201);
      return teams.saveRole(shopId, { name: request.body.name, permissions });
    },
  );

  app.put<{ Params: { id: string }; Body: RoleBody }>(
    '/team/roles/:id',
    {
      onRequest: onRequest.change,
      schema: { body: role, response: { 200: anyObject } },
    },
    async (request) => {
      const { market, shopId, teams, team } = await shopOf(request);
      const before = roleOf(team, request.params.id);
      const { name } = request.body;
      const permissions = complete(request.body.permissions);
      checkMayEdit(request, team, before);
      checkMayGive(request, { permissions });
      checkName(team, name, before.id);
      const after = await teams.saveRole(shopId, {
        id: before.id,
        name,
        permissions,
      });
      if (permissions.join() !== before.permissions.join()) {
        signOut(market, shopId, withRole(team, before.id));
      }
      return after;
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/team/roles/:id',
    { onRequest: onRequest.change, schema: { response: { 204: nothing } } },
    async (request, reply) => {
      const { shopId, teams, team } = await shopOf(request);
      const before = roleOf(team, request.params.id);
      checkMayEdit(request, team, before);
      if (withRole(team, before.id).length) {
        throw new HttpError(409, 'Give its people another role first');
      }
      await teams.removeRole(shopId, before.id);
      reply.code(204);
    },
  );
}

/** What they may no longer do doesn't stay open. */
function signOut(
  market: AreaMarket,
  shopId: string,
  members: readonly CompanyMember[],
): void {
  for (const { personId } of members) {
    if (personId) market.people.signOut(personId, shopId);
  }
}

function checkMayGive(
  { visitor }: FastifyRequest,
  { permissions }: Pick<CompanyRole, 'permissions'>,
): void {
  const { user } = requireSignedIn(visitor);
  if (!permissions.every((one) => user.permissions.includes(one))) {
    throw new HttpError(403, 'You can’t give more than you may do yourself');
  }
}

function checkMayChange(
  request: FastifyRequest,
  team: CompanyTeam,
  member: CompanyMember,
): void {
  const { user } = requireSignedIn(request.visitor);
  // A shop always keeps somebody who may do everything: whoever is asking.
  if (member.personId === user.id) {
    throw new HttpError(403, 'Somebody else has to change what you do');
  }
  checkMayGive(request, roleOf(team, member.roleId));
}

function checkMayEdit(
  request: FastifyRequest,
  team: CompanyTeam,
  role: CompanyRole,
): void {
  if (role.isOwner) throw new HttpError(403, 'Owners may do everything');
  const { user } = requireSignedIn(request.visitor);
  if (withRole(team, role.id).some(({ personId }) => personId === user.id)) {
    throw new HttpError(403, 'Somebody else has to change what you do');
  }
  checkMayGive(request, role);
}

function checkName(team: CompanyTeam, name: string, except?: string): void {
  const same = (one: string) => one.trim().toLowerCase();
  if (
    team.roles.some((one) => one.id !== except && same(one.name) === same(name))
  ) {
    throw new HttpError(409, 'There is a role with this name');
  }
}

const withRole = (team: CompanyTeam, roleId: string) =>
  team.members.filter((one) => one.roleId === roleId);

function memberOf(team: CompanyTeam, memberId: string): CompanyMember {
  const found = team.members.find((one) => one.id === memberId);
  if (!found) throw new HttpError(404, 'They don’t work here');
  return found;
}

function roleOf(team: CompanyTeam, roleId: string): CompanyRole {
  const found = team.roles.find((one) => one.id === roleId);
  if (!found) throw new HttpError(404, 'This role doesn’t exist');
  return found;
}

/** Whoever changes something also sees it. */
function complete(permissions: readonly string[]): readonly string[] {
  return [
    ...new Set(
      permissions.flatMap((one) =>
        one.endsWith('.manage') ? [one.replace(/manage$/, 'view'), one] : [one],
      ),
    ),
  ].sort();
}
