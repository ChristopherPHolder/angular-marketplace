// @vitest-environment node
import { createSignInServer } from '@marketplace/server/testing';
import { sessionRoutes } from './session-routes';
import { codeAt, periodOf } from './time-codes';

const SECOND_STEP = '/api/session/second-step';

describe('secondStepRoutes', () => {
  it('asks for a code from the app after the password', async () => {
    const { server, codeIn } = await createProtected();
    const phone = server.visitor();

    const half = await phone.signIn('ada@example.com');
    const between = await phone.get('/api/session');
    const wrong = await phone.post(SECOND_STEP, { code: '000000' });
    const whole = await phone.post(SECOND_STEP, { code: codeIn(1) });

    expect(half.statusCode).toBe(202);
    expect(half.json()).toEqual({ needs: 'code' });
    expect(between.json()).toBeNull();
    expect(wrong.statusCode).toBe(422);
    expect(whole.statusCode).toBe(201);
    expect((await phone.get('/api/session')).json()).toMatchObject({
      name: 'Ada',
    });
  });

  it('takes the code only where the password was', async () => {
    const { server, codeIn } = await createProtected();
    await server.visitor().signIn('ada@example.com');
    const stranger = server.visitor();
    await stranger.get('/api/session');

    const answer = await stranger.post(SECOND_STEP, { code: codeIn(1) });

    expect(answer.statusCode).toBe(410);
  });

  it('takes a code from an e-mail for the first half only', async () => {
    const { server } = await createProtected();
    const client = server.visitor();
    await client.get('/api/session');

    const answer = await client.post('/api/session/codes/redemption', {
      email: 'ada@example.com',
      code: '123456',
    });

    expect(answer.statusCode).toBe(202);
  });

  it('lets somebody without their phone in with a recovery code, once', async () => {
    const { server, recoveryCodes } = await createProtected();
    const [code] = recoveryCodes;
    const enter = async () => {
      const client = server.visitor();
      await client.signIn('ada@example.com');
      return client.post(SECOND_STEP, { code });
    };

    expect((await enter()).statusCode).toBe(201);
    expect((await enter()).statusCode).toBe(422);
  });

  it('gives out new recovery codes, and the old ones stop working', async () => {
    const { server, ada, recoveryCodes } = await createProtected();

    const renewed = await ada.post(`${SECOND_STEP}/recovery-codes`);

    expect(renewed.statusCode).toBe(201);
    const enterWith = async (code: string) => {
      const client = server.visitor();
      await client.signIn('ada@example.com');
      return (await client.post(SECOND_STEP, { code })).statusCode;
    };
    expect(await enterWith(recoveryCodes[0])).toBe(422);
    expect(await enterWith(renewed.json().recoveryCodes[0])).toBe(201);
  });

  it('has no recovery codes for somebody without a second step', async () => {
    const ada = await (await createSignInServer(sessionRoutes)).signedIn('ada');
    await ada.post('/api/session/confirmation', { password: 'demo' });

    const answer = await ada.post(`${SECOND_STEP}/recovery-codes`);

    expect(answer.statusCode).toBe(409);
  });

  it('never locks out others who share the account', async () => {
    const { server } = await createProtected('fay');

    const other = await server.visitor().signIn('fay@example.com');

    expect(other.statusCode).toBe(201);
  });

  it('changes nothing before "is it still you?"', async () => {
    const ada = await (await createSignInServer(sessionRoutes)).signedIn('ada');

    expect((await ada.post(`${SECOND_STEP}/key`)).statusCode).toBe(403);
    expect((await ada.delete(SECOND_STEP)).statusCode).toBe(403);
  });

  it('can be turned off again', async () => {
    const { server, ada } = await createProtected();
    expect((await ada.get(SECOND_STEP)).json()).toEqual({
      isOn: true,
      codesLeft: 8,
    });

    await ada.delete(SECOND_STEP);

    const answer = await server.visitor().signIn('ada@example.com');
    expect(answer.statusCode).toBe(201);
  });

  async function createProtected(name: 'ada' | 'fay' = 'ada') {
    const server = await createSignInServer(sessionRoutes);
    const ada = await server.signedIn(name);
    await ada.post('/api/session/confirmation', { password: 'demo' });
    const { key } = (await ada.post(`${SECOND_STEP}/key`)).json();
    /** What the app shows so many half minutes from now. */
    const codeIn = (periods: number) =>
      codeAt(key, periodOf(Date.now()) + periods);
    const turnedOn = await ada.put(SECOND_STEP, { code: codeIn(0) });
    expect(turnedOn.statusCode).toBe(200);
    const { recoveryCodes } = turnedOn.json();
    return { server, ada, codeIn, recoveryCodes };
  }
});
