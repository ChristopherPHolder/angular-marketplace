// @vitest-environment node
import {
  NewCompany,
  TeamSource,
} from '@marketplace/core/authentication/contract';
import {
  CompanyMember,
  CompanyRole,
} from '@marketplace/core/authentication/util';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { createPluginServer, people } from '@marketplace/server/testing';
import { visitorOf, SessionStore } from '@marketplace/server/session';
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
  const dora = visitorOf(new SessionStore().open(people.dora, 'sneakers'));
  const ada = visitorOf(new SessionStore().open(people.ada, 'sneakers'));

  it('belongs to whoever asked for it, once the market lets it in', async () => {
    const { data, told, opened } = await setup([asked]);

    await data.change('seller', asked.id, { status: 'active' }, dora);
    await data.change('seller', asked.id, { status: 'away' }, ada);
    await data.change('seller', asked.id, { status: 'active' }, ada);

    await expect
      .poll(() => told)
      .toEqual([{ to: 'demo:ada', topic: 'shop.opened' }]);
    expect(opened).toEqual([
      { id: asked.id, name: 'Pier 9', ownerId: 'demo:ada' },
    ]);
  });

  it('is checked again when the business has another name', async () => {
    const shop = { ...asked, status: 'active', verified: true } as const;
    const { data } = await setup([shop]);
    const isVerified = async () =>
      (await data.findOne('seller', shop.id))['verified'];

    await data.change('seller', shop.id, { about: 'New here' }, ada);
    await data.change('seller', shop.id, { legalName: 'Pier Ltd' }, dora);
    expect(await isVerified()).toBe(true);
    await data.change('seller', shop.id, { legalName: 'Other Ltd' }, ada);

    await expect.poll(isVerified).toBe(false);
  });
});

/** The shop of Ben, who leads it. Rich owns it, and Ada sells. */
async function setup(seller: readonly { readonly id: string }[] = []) {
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
    find: async (id) =>
      id === 'demo:kicks' ? structuredClone(team) : undefined,
    async invite(_id, { name, email, roleId }) {
      const one = { ...member(`m-${name}`, name, roleId), email };
      team.members.push(one);
      return one;
    },
    async giveRole(_id, memberId, roleId) {
      team.members = team.members.map((one) =>
        one.id === memberId ? { ...one, roleId } : one,
      );
    },
    async remove(_id, memberId) {
      team.members = team.members.filter(({ id }) => id !== memberId);
    },
    async saveRole(_id, { id = 'new', name, permissions }) {
      const one = { ...role(id, permissions), name };
      team.roles = [...team.roles.filter((other) => other.id !== id), one];
      return one;
    },
    async removeRole(_id, roleId) {
      team.roles = team.roles.filter(({ id }) => id !== roleId);
    },
  };
  const companies = {
    teams,
    open: async (company: NewCompany) => void opened.push(company),
  };
  const server = await createPluginServer(sellingServer, {
    items: { seller },
    services: { authentication: { companies } },
  });
  return { ...server, team, opened };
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
