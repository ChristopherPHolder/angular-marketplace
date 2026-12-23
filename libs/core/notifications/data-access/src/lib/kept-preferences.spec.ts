import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { USUAL_DELIVERY } from '@marketplace/core/notifications/util';
import { signIn } from '@marketplace/core/session/testing';
import { KeptPreferences } from './kept-preferences';

const PATH =
  'markets/wheels/settings/account/preferences/notification-settings';

describe(KeptPreferences, () => {
  it('is what is usual for a visitor', () => {
    const { preferences } = createPreferences();

    expect(preferences.current()).toEqual(USUAL_DELIVERY);
    expect(preferences.status()).toBe('ready');
  });

  it('knows what somebody chose on another device', async () => {
    const { preferences } = createPreferences({ emails: 'weekly' });

    signIn();

    await expect.poll(() => preferences.current().emails).toBe('weekly');
  });

  it('counts at once and is kept', async () => {
    const { preferences, api } = createPreferences();
    signIn();
    await expect.poll(preferences.status).toBe('ready');

    const saved = preferences.change({ emails: 'daily' });
    expect(preferences.current().emails).toBe('daily');
    await saved;

    expect(api.writes.at(-1)).toMatchObject({
      method: 'PUT',
      path: PATH,
      body: { emails: 'daily' },
    });
  });

  it('takes back what couldn’t be kept', async () => {
    const { preferences, api } = createPreferences();
    signIn();
    await expect.poll(preferences.status).toBe('ready');
    api.fail('PUT', PATH);

    await expect(preferences.change({ emails: 'daily' })).rejects.toThrow();

    expect(preferences.current().emails).toBe('at-once');
  });

  function createPreferences(kept: object = {}) {
    TestBed.configureTestingModule({
      providers: [
        KeptPreferences,
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, kept);
    return { api, preferences: TestBed.inject(KeptPreferences) };
  }
});
