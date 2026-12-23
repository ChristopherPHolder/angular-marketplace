import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RecordHistories } from '@marketplace/core/activity/util';

const LISTING = { entities: 'listings', id: 'demo:1' };
const PATH = 'markets/wheels/history/listings/demo%3A1';

describe(RecordHistories, () => {
  it('knows what happened to one record of this market', async () => {
    const { histories, api } = createHistories();
    const created = {
      id: '1',
      at: '2026-03-09T12:00:00Z',
      kind: 'created',
      isMine: false,
    };
    api.onGet(PATH, { items: [created] });

    await expect(histories.of(LISTING)).resolves.toEqual([created]);
  });

  it('keeps what both sides read apart from notes', async () => {
    const { histories, api } = createHistories();

    await histories.say(LISTING, 'Please add a picture of the sole');
    await histories.note(LISTING, 'Second time this month');
    await histories.forget(LISTING, 'entry 2');

    expect(api.writes).toMatchObject([
      { path: PATH, body: { kind: 'said' } },
      { path: PATH, body: { kind: 'noted', text: 'Second time this month' } },
      { method: 'DELETE', path: `${PATH}/entry%202` },
    ]);
  });

  function createHistories() {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    return {
      histories: TestBed.inject(RecordHistories),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
