import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PersonalisationStore } from './personalisation-store';

describe(PersonalisationStore, () => {
  it('writes to the owner’s subject, and takes it back without values', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'sneakers' }),
        provideApiClientFake(),
      ],
    });
    const store = TestBed.inject(PersonalisationStore);
    const api = TestBed.inject(ApiClientFake);

    await store.set('group:trade', 'prices', { percentOff: 5 });
    await store.set('group:trade', 'prices', undefined);

    const path =
      'markets/sneakers/personal/operator/settings/group%3Atrade/prices';
    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { percentOff: 5 } },
      { method: 'DELETE', path },
    ]);
  });
});
