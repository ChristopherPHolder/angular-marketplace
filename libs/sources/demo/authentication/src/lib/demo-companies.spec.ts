import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoAuthenticationSource } from './create-demo-authentication-source';
import { DemoCompanies } from './demo-companies';

const HARBOUR = 'demo:1';

describe(DemoCompanies, () => {
  it.effect(
    'gives the seller of the demo a team, with somebody who hasn’t come yet',
    () =>
      Effect.gen(function* () {
        const { companies } = setup();

        const team = yield* companies.teams.find(HARBOUR);

        expect(team?.roles.map(({ name }) => name)).toEqual([
          'Owner',
          'Sales',
          'Bookkeeping',
          'Only looks',
        ]);
        expect(team?.members[0]).toMatchObject({
          name: 'Milo Brandt',
          roleId: 'owner',
        });
        expect(team?.members.filter(({ joinedAt }) => !joinedAt).length).toBe(
          1,
        );
      }),
  );

  it.effect(
    'lets somebody who was asked work there, with that role and no more',
    () =>
      Effect.gen(function* () {
        const { companies } = setup();
        const member = yield* companies.teams.invite(HARBOUR, {
          name: 'Ada Field',
          email: 'Ada.Field@mail.invalid',
          roleId: 'bookkeeping',
        });

        expect(yield* companies.list('demo:1')).toEqual([
          { id: HARBOUR, name: 'Harbour Supply', role: 'Bookkeeping' },
        ]);
        const ada = yield* companies.actFor('demo:1', HARBOUR);

        expect(ada?.sellerId).toBe(HARBOUR);
        expect(ada?.permissions).toContain('earnings.payouts.view');
        expect(ada?.permissions).toContain('selling.sales.view');
        expect(ada?.permissions).not.toContain('selling.sales.manage');
        expect(ada?.permissions).not.toContain('selling.team.view');
        const { members = [] } = (yield* companies.teams.find(HARBOUR)) ?? {};
        expect(
          members.find(({ id }) => id === member.id)?.joinedAt,
        ).toBeDefined();
      }),
  );

  it.effect('follows a role that changes, and forgets who left', () =>
    Effect.gen(function* () {
      const { companies } = setup();
      const { id } = yield* companies.teams.invite(HARBOUR, {
        name: 'Ada Field',
        email: 'ada.field@mail.invalid',
        roleId: 'sales',
      });

      yield* companies.teams.saveRole(HARBOUR, {
        id: 'sales',
        name: 'Counter',
        permissions: ['selling.sales.view'],
      });
      const ada = yield* companies.actFor('demo:1', HARBOUR);
      yield* companies.teams.remove(HARBOUR, id);

      expect(ada?.permissions).toEqual(['selling.sales.view']);
      expect(yield* companies.list('demo:1')).toEqual([]);
      expect(yield* companies.actFor('demo:1', HARBOUR)).toBeUndefined();
    }),
  );

  it.effect(
    'gives a new shop to whoever asked for it, from the next time they sign in',
    () =>
      Effect.gen(function* () {
        const { companies, signIn, find } = setup();
        const ilse = { email: 'ilse.orrin@mail.invalid', password: 'x' };
        expect(yield* signIn(ilse)).not.toHaveProperty('sellerId');

        yield* companies.open({
          id: 'demo:99',
          name: 'Pier 9',
          ownerId: 'demo:4',
        });

        const owner = { sellerId: 'demo:99', organization: 'Pier 9' };
        expect(yield* signIn(ilse)).toMatchObject(owner);
        expect(yield* find('demo:4')).toMatchObject(owner);
        expect(yield* companies.actFor('demo:4', undefined)).toMatchObject({
          permissions: [],
        });
      }),
  );

  function setup() {
    return createDemoAuthenticationSource(
      mergeConfiguration({ market: 'harbour' }),
      createDemoConnection({ firstDay: fixedClock().now() }),
    );
  }
});
