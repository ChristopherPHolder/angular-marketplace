import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { AccountSecurity } from './account-security';

describe(AccountSecurity, () => {
  it('hands over the recovery codes once the app proves itself', async () => {
    const { security, api } = createSecurity();
    api.onPut('session/second-step', { recoveryCodes: ['abcde-fghjk'] });

    expect(await security.turnOn('123456')).toEqual(['abcde-fghjk']);
  });

  it('says when somebody has to confirm once more that it is them', async () => {
    const { security, api } = createSecurity();
    api.fail('PUT', 'session/password', 403);

    await expect(security.changePassword('blue kettle')).rejects.toMatchObject({
      problem: 'expired',
    });
  });

  function createSecurity() {
    TestBed.configureTestingModule({ providers: [provideApiClientFake()] });
    return {
      security: TestBed.inject(AccountSecurity),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
