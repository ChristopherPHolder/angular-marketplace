import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { QuestionnairesStore } from './questionnaires-store';

describe(QuestionnairesStore, () => {
  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('call-back', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'blocks/questionnaires/call-back',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    return {
      store: TestBed.inject(QuestionnairesStore),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
