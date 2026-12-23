import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideConfiguration } from '@marketplace/core/configuration/data-access';
import {
  marketMother,
  provideMarket,
  useMarket,
} from '@marketplace/core/configuration/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { StaffLook } from './staff-look';

const homes = marketMother.homes();

describe(StaffLook, () => {
  it('lays the look for staff over the market', () => {
    const { store } = startWork();

    expect(store.configuration()).toMatchObject({
      market: homes.market,
      frame: 'dashboard',
      language: 'en',
    });
  });

  it('comes back to the market as it is by now', async () => {
    const { store, look } = startWork({ name: 'A new name' });

    await look.leave();

    expect(store.configuration()).toMatchObject({
      name: 'A new name',
      language: homes.language,
    });
  });

  it('leaves another market alone', async () => {
    const { store, look, api } = startWork();
    useMarket({ market: 'cars', name: 'Cars' });

    await look.leave();

    expect(store.configuration().name).toBe('Cars');
    expect(api.reads).toEqual([]);
  });

  function startWork(changes: object = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideConfiguration(),
        provideMarket(homes),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(
      `markets/${homes.market}/configuration`,
      { ...homes, ...changes },
    );
    const look = TestBed.inject(StaffLook);
    look.enter({ ...homes, frame: 'dashboard', language: 'en' });
    return { api, look, store: TestBed.inject(MarketStore) };
  }
});
