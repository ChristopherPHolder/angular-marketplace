// @vitest-environment node
import { listingMother } from '@marketplace/entities/listing/testing';
import { userMother } from '@marketplace/entities/user/testing';
import { createTestServer } from '../testing/create-test-server';

const MARKET = '/api/markets/sneakers';
const AUDIT = `${MARKET}/settings/operations/audit/audit-log`;
const LOOKS = `${MARKET}/settings/operations/support-access/access-log`;
const ASK = {
  kind: 'operations/support-access/request-access-to-an-account',
  answers: { theirEMail: 'ada@example.com', whyNeedLook: 'Case C-7' },
};

const server = () =>
  createTestServer({
    items: {
      listing: [
        listingMother.build({
          id: 'demo:1',
          title: 'Runner One',
          status: 'live',
          sellerId: 'demo:kicks',
        }),
      ],
      user: [userMother.build({ id: 'demo:1', name: 'Una', role: 'member' })],
    },
  });

describe('the audit log', () => {
  it('has a line for everything staff do, and none for sellers', async () => {
    const all = await server();
    const [ben, hugo, iris] = [
      await all.signedIn('ben'),
      await all.signedIn('hugo'),
      await all.signedIn('iris'),
    ];

    await ben.put(`${MARKET}/listings/demo:1`, { title: 'Runner Two' });
    await hugo.put(`${MARKET}/users/demo:1`, { role: 'staff' });
    await iris.put(
      `${MARKET}/settings/operations/support-desk/reply-templates`,
      { rows: [] },
    );

    const { rows } = (await iris.get(AUDIT)).json();
    expect(rows.slice(0, 2)).toMatchObject([
      { who: 'Iris', toWhat: 'Reply templates' },
      { who: 'Hugo', did: 'Changed a user: role', toWhat: 'Una' },
    ]);
    expect(JSON.stringify(rows)).not.toContain('Runner Two');
  });

  it("can't be changed by anybody", async () => {
    const iris = await (await server()).signedIn('iris');

    for (const page of [AUDIT, LOOKS]) {
      expect((await iris.put(page, { rows: [] })).statusCode).toBe(403);
    }
  });

  it('is for whoever may read it', async () => {
    const hugo = await (await server()).signedIn('hugo');

    expect((await hugo.get(AUDIT)).statusCode).toBe(403);
    expect((await hugo.get(LOOKS)).statusCode).toBe(403);
  });

  it('keeps who looked into an account, and why', async () => {
    const all = await server();
    const [ada, iris] = [await all.signedIn('ada'), await all.signedIn('iris')];

    const refused = await ada.post(`${MARKET}/requests`, ASK);
    await iris.post(`${MARKET}/requests`, ASK);

    expect(refused.statusCode).toBe(403);
    const { rows } = (await iris.get(LOOKS)).json();
    expect(rows[0]).toMatchObject({
      who: 'Iris',
      whoseAccount: 'ada@example.com',
      why: 'Case C-7',
    });
  });
});
