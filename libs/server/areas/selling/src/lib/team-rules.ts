import { Effect } from 'effect';
import {
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';
import { Conflict, Forbidden, NotFound } from '@marketplace/server/http';
import { signedIn } from '@marketplace/server/session';

/** Nobody gives more than they have, and nobody changes what they do themselves. */

export const checkMayGive = Effect.fnUntraced(function* ({
  permissions,
}: Pick<CompanyRole, 'permissions'>) {
  const { user } = yield* signedIn;
  if (!permissions.every((one) => user.permissions.includes(one))) {
    return yield* new Forbidden({
      message: 'You can’t give more than you may do yourself',
    });
  }
});

export const checkMayChange = Effect.fnUntraced(function* (
  team: CompanyTeam,
  member: CompanyMember,
) {
  const { user } = yield* signedIn;
  // A shop always keeps somebody who may do everything: whoever is asking.
  if (member.personId === user.id) return yield* somebodyElse();
  yield* checkMayGive(yield* roleOf(team, member.roleId));
});

export const checkMayEdit = Effect.fnUntraced(function* (
  team: CompanyTeam,
  role: CompanyRole,
) {
  if (role.isOwner) {
    return yield* new Forbidden({ message: 'Owners may do everything' });
  }
  const { user } = yield* signedIn;
  if (withRole(team, role.id).some(({ personId }) => personId === user.id)) {
    return yield* somebodyElse();
  }
  yield* checkMayGive(role);
});

const somebodyElse = () =>
  new Forbidden({ message: 'Somebody else has to change what you do' });

export const checkName = Effect.fnUntraced(function* (
  team: CompanyTeam,
  name: string,
  except?: string,
) {
  const same = (one: string) => one.trim().toLowerCase();
  if (
    team.roles.some((one) => one.id !== except && same(one.name) === same(name))
  ) {
    return yield* new Conflict({ message: 'There is a role with this name' });
  }
});

export const withRole = (team: CompanyTeam, roleId: string) =>
  team.members.filter((one) => one.roleId === roleId);

export const memberOf = Effect.fnUntraced(function* (
  team: CompanyTeam,
  memberId: string,
) {
  const found = team.members.find((one) => one.id === memberId);
  if (found) return found;
  return yield* new NotFound({ message: 'They don’t work here' });
});

export const roleOf = Effect.fnUntraced(function* (
  team: CompanyTeam,
  roleId: string,
) {
  const found = team.roles.find((one) => one.id === roleId);
  if (found) return found;
  return yield* new NotFound({ message: 'This role doesn’t exist' });
});
