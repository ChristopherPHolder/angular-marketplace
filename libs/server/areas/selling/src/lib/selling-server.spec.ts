// @vitest-environment node
import { Effect } from 'effect';
import { NewCompany, TeamSource } from '@marketplace/server/plugins';
import { CompanyMember, CompanyRole } from '@marketplace/core/session/util';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { Client } from '@marketplace/server/http/testing';
import { createPluginServer, people } from '@marketplace/server/testing';
import { Sessions, visitorOf } from '@marketplace/server/session';
import { sellingServer } from './selling-server';

const SALES = ['selling.sales.manage', 'selling.sales.view'];
const TEAM = ['selling.team.manage', 'selling.team.view'];
/** Ben may do all of this, and nothing about money. */
const BENS = [...people.ben.permissions, ...SALES, ...TEAM];

describe('/team', () => {
  it('shows a shop its own people, and nobody else’s', async () => {
    const { signedIn } = await setup();

    const own = await signedIn('ben', ...TEAM).get('/team');

    expect(own.json().members.map(({ name }: CompanyMember) => name)).toEqual([
      'Ben',
      'Ada',
      'Rich',
    ]);
    expect((await signedIn('cleo', ...TEAM).get('/team')).statusCode).toBe(404);
    expect((await signedIn('ben').get('/team')).statusCode).toBe(403);
    expect((await signedIn('hana', ...TEAM).get('/team')).statusCode).toBe(404);
  });

  it('asks somebody to join, once', async () => {
    const { signedIn, told, team } = await setup();
    const ben = signedIn('ben', ...TEAM, ...SALES);
    const invitation = {
      name: 'Hana',
      email: 'Hana@Example.com',
      roleId: 'sales',
    };

    const invited = await ben.post('/team/members', invitation);
    const again = await ben.post('/team/members', invitation);

    expect(invited.statusCode).toBe(201);
    expect(team.members.at(-1)).toMatchObject({
      email: 'hana@example.com',
      roleId: 'sales',
    });
    expect(told).toEqual([{ to: 'demo:hana', topic: 'team.invited' }]);
    expect(again.statusCode).toBe(409);
  });

  it('gives nobody more than whoever asks may do', async () => {
    const { signedIn, team } = await setup();
    const ben = signedIn('ben', ...TEAM, ...SALES);
    const person = { name: 'Hana', email: 'hana@example.com' };

    const owner = await ben.post('/team/members', {
      ...person,
      roleId: 'owner',
    });
    const promoted = await ben.put('/team/members/m-ada', { roleId: 'owner' });
    const demoted = await ben.put('/team/members/m-rich', { roleId: 'sales' });
    const role = await ben.put('/team/roles/sales', {
      name: 'Sales',
      permissions: [...SALES, 'earnings.payouts.manage'],
    });

    for (const answer of [owner, promoted, demoted, role]) {
      expect(answer.statusCode).toBe(403);
    }
    expect(team.members.map(({ roleId }) => roleId)).toEqual([
      'lead',
      'sales',
      'owner',
    ]);
  });

  it('lets nobody change what they do themselves', async () => {
    const { signedIn } = await setup();
    const ben = signedIn('ben', ...TEAM, ...SALES);

    expect((await ben.delete('/team/members/m-ben')).statusCode).toBe(403);
    expect(
      (await ben.put('/team/members/m-ben', { roleId: 'sales' })).statusCode,
    ).toBe(403);
    expect(
      (await ben.put('/team/roles/lead', { name: 'Boss', permissions: SALES }))
        .statusCode,
    ).toBe(403);
  });

  it('ends what somebody has open once they may do something else', async () => {
    const { signedIn, signedOut, team } = await setup();
    const ben = signedIn('ben', ...TEAM, ...SALES);

    await ben.put('/team/roles/sales', { name: 'Counter', permissions: SALES });
    expect(signedOut).toEqual([]);
    await ben.put('/team/roles/sales', {
      name: 'Counter',
      permissions: ['selling.sales.manage'],
    });
    expect(signedOut).toEqual([]);
    await ben.put('/team/roles/sales', {
      name: 'Counter',
      permissions: ['selling.sales.view'],
    });
    expect(signedOut).toEqual([{ who: 'demo:ada', of: 'demo:kicks' }]);
    await ben.delete('/team/members/m-ada');

    expect(signedOut.length).toBe(2);
    expect(team.members.map(({ name }) => name)).toEqual(['Ben', 'Rich']);
  });

  it('keeps a role while somebody has it, and two with one name apart', async () => {
    const { signedIn, team } = await setup();
    const ben = signedIn('ben', ...TEAM, ...SALES);
    const role = { name: 'Photos', permissions: ['selling.editor.manage'] };

    expect((await ben.delete('/team/roles/sales')).statusCode).toBe(409);
    const made = await ben.post('/team/roles', role);
    expect(made.json().permissions).toEqual([
      'selling.editor.manage',
      'selling.editor.view',
    ]);
    expect(
      (await ben.post('/team/roles', { ...role, name: 'photos ' })).statusCode,
    ).toBe(409);
    expect((await ben.delete(`/team/roles/${made.json().id}`)).statusCode).toBe(
      204,
    );
    expect(team.roles.length).toBe(3);
  });

  it('says so where somebody else keeps the teams', async () => {
    const { signedIn } = await createPluginServer(sellingServer);

    expect((await signedIn('ben', ...TEAM).get('/team')).statusCode).toBe(405);
  });
});

describe('a new shop', () => {
  const asked = sellerMother.build({
    id: 'demo:new',
    name: 'Pier 9',
    userId: 'demo:ada',
    status: 'pending',
  });
  it('belongs to whoever asked for it, once the market lets it in', async () => {
    const { change, told, opened } = await setup([asked]);

    await change(asked.id, { status: 'active' }, 'dora');
    await change(asked.id, { status: 'away' }, 'ada');
    await change(asked.id, { status: 'active' }, 'ada');

    await expect
      .poll(() => told)
      .toEqual([{ to: 'demo:ada', topic: 'shop.opened' }]);
    expect(opened).toEqual([
      { id: asked.id, name: 'Pier 9', ownerId: 'demo:ada' },
    ]);
  });

  it('is checked again when the business has another name', async () => {
    const shop = { ...asked, status: 'active', verified: true } as const;
    const { data, run, change } = await setup([shop]);
    const isVerified = async () =>
      (await run(data.findOne('seller', shop.id)))['verified'];

    await change(shop.id, { about: 'New here' }, 'ada');
    await change(shop.id, { legalName: 'Pier Ltd' }, 'dora');
    expect(await isVerified()).toBe(true);
    await change(shop.id, { legalName: 'Other Ltd' }, 'ada');

    await expect.poll(isVerified).toBe(false);
  });
});

describe('/shops', () => {
  const pier = { name: ' Pier 9 ', kind: 'private', contactPhone: '555 0100' };

  it('opens one at once where nobody looks at it first', async () => {
    const { signedIn, data, run, opened } = await setup([], { review: false });

    const answer = await signedIn('ada').post('/shops', pier);
    const again = await signedIn('ada').post('/shops', pier);

    expect(answer.statusCode).toBe(201);
    const { id } = answer.json();
    expect(await run(data.findOne('seller', id))).toMatchObject({
      name: 'Pier 9',
      contactPhone: '555 0100',
      userId: 'demo:ada',
      status: 'active',
    });
    expect(opened).toEqual([{ id, name: 'Pier 9', ownerId: 'demo:ada' }]);
    expect(again.statusCode).toBe(409);
  });

  it('opens none where somebody has to look at it', async () => {
    const { signedIn, opened } = await setup();

    const answer = await signedIn('ada').post('/shops', pier);

    expect(answer.statusCode).toBe(403);
    expect(opened).toEqual([]);
  });
});

describe('/shops/:id/letters', () => {
  const letter = {
    name: 'Rune',
    email: 'rune@mail.invalid',
    phone: '555 0100',
    text: 'Is it still there?',
  };
  const shop = sellerMother.build({
    id: 'demo:9',
    userId: 'demo:ben',
    status: 'active',
  });

  /** A browser that opened a page before, so it has a token. */
  const guest = (client: Client) => {
    client.cookies['XSRF-TOKEN'] = 'token';
    return client;
  };

  it('brings what a guest writes to the seller, who hasn’t read it yet', async () => {
    const { visitor, data, run } = await setup([shop]);

    const answer = await guest(visitor()).post('/shops/demo:9/letters', letter);

    expect(answer.statusCode).toBe(204);
    expect(await run(data.all('conversation'))).toMatchObject([
      {
        withId: 'demo:ben',
        startedById: '',
        guest: { name: 'Rune', email: 'rune@mail.invalid', phone: '555 0100' },
        messages: [{ text: 'Is it still there?' }],
        unread: 1,
      },
    ]);
  });

  it('takes none without a way to answer, or for a closed shop', async () => {
    const closedShop = { ...shop, status: 'closed' };
    const { visitor } = await setup([closedShop]);
    const path = '/shops/demo:9/letters';

    const nowhere = await guest(visitor()).post(path, {
      ...letter,
      email: 'rune',
    });
    const closed = await guest(visitor()).post(path, letter);

    expect([nowhere.statusCode, closed.statusCode]).toEqual([400, 404]);
  });
});

/** The shop of Ben, who leads it. Rich owns it, and Ada sells. */
async function setup(
  seller: readonly { readonly id: string }[] = [],
  shops?: { readonly review: boolean },
) {
  const team = {
    members: [
      member('m-ben', 'Ben', 'lead'),
      member('m-ada', 'Ada', 'sales'),
      member('m-rich', 'Rich', 'owner'),
    ] as CompanyMember[],
    roles: [
      role('owner', [...BENS, 'earnings.payouts.manage'], true),
      role('lead', BENS),
      role('sales', SALES),
    ] as CompanyRole[],
  };
  const opened: NewCompany[] = [];
  const teams: TeamSource = {
    find: (id) =>
      Effect.sync(() =>
        id === 'demo:kicks' ? structuredClone(team) : undefined,
      ),
    invite: (_id, { name, email, roleId }) =>
      Effect.sync(() => {
        const one = { ...member(`m-${name}`, name, roleId), email };
        team.members.push(one);
        return one;
      }),
    giveRole: (_id, memberId, roleId) =>
      Effect.sync(() => {
        team.members = team.members.map((one) =>
          one.id === memberId ? { ...one, roleId } : one,
        );
      }),
    remove: (_id, memberId) =>
      Effect.sync(() => {
        team.members = team.members.filter(({ id }) => id !== memberId);
      }),
    saveRole: (_id, { id = 'new', name, permissions }) =>
      Effect.sync(() => {
        const one = { ...role(id, permissions), name };
        team.roles = [...team.roles.filter((other) => other.id !== id), one];
        return one;
      }),
    removeRole: (_id, roleId) =>
      Effect.sync(() => {
        team.roles = team.roles.filter(({ id }) => id !== roleId);
      }),
  };
  const companies = {
    teams,
    open: (company: NewCompany) => Effect.sync(() => void opened.push(company)),
  };
  const server = await createPluginServer(sellingServer, {
    items: { seller, conversation: [] },
    companies,
    configuration: shops && { selling: { shops } },
  });
  /** Changes the shop as one of them, like a page does. */
  const change = (id: string, changes: object, by: 'ada' | 'dora') =>
    server.run(
      Effect.gen(function* () {
        const sessions = yield* Sessions;
        const { session } = yield* sessions.open(people[by], 'sneakers');
        const visitor = visitorOf(session);
        yield* server.data.change('seller', id, { ...changes }, visitor);
      }),
    );
  return { ...server, team, opened, change };
}

function member(id: string, name: string, roleId: string): CompanyMember {
  const short = name.toLowerCase();
  return {
    id,
    personId: `demo:${short}`,
    name,
    email: `${short}@example.com`,
    roleId,
    invitedAt: '2026-01-05T08:00:00.000Z',
  };
}

function role(
  id: string,
  permissions: readonly string[],
  isOwner = false,
): CompanyRole {
  return { id, name: id, permissions: [...permissions].sort(), isOwner };
}
