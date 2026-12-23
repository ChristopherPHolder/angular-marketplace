import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PlaceHolds } from './place-holds';

const ticket = {
  id: 'demo:1',
  status: 'reserved',
  number: 'T-1',
  code: '7KQ2-M9XD',
  eventId: 'demo:5',
  eventName: 'Low Tide',
  placeId: 'A/1/1',
  placeName: 'Stalls, row 1, seat 1',
  zoneName: 'Front',
  channel: 'online',
  price: { amount: 30, currency: 'EUR' },
  bookedAt: '2026-03-09T12:00:00Z',
  needsProof: false,
};

describe(PlaceHolds, () => {
  it('asks for places and says which are gone', async () => {
    const { holds, api } = setup();
    api.onPost('markets/orbit/areas/venues/place-holds', {
      holdCode: 'abc',
      tickets: [ticket, { id: 'broken' }],
      gone: ['A/1/2'],
      until: '2026-03-09T12:10:00Z',
    });

    const answer = await holds.hold({
      eventId: 'demo:5',
      places: ['A/1/1', 'A/1/2'],
      keepRest: true,
    });

    expect(answer).toEqual({
      holdCode: 'abc',
      tickets: [ticket],
      gone: ['A/1/2'],
      until: '2026-03-09T12:10:00Z',
    });
    expect(api.writes[0].body).toMatchObject({ places: ['A/1/1', 'A/1/2'] });
  });

  it('pays for them or lets them go by their code', async () => {
    const { holds, api } = setup();
    api.onPost('markets/orbit/areas/venues/place-holds/a%2Fb/tickets', {
      items: [{ ...ticket, status: 'valid' }],
    });

    expect(
      await holds.confirm('a/b', { holderNames: ['Ada Field'] }),
    ).toMatchObject([{ status: 'valid' }]);
    await holds.release('a/b');

    expect(api.writes.at(-1)).toMatchObject({
      method: 'DELETE',
      path: 'markets/orbit/areas/venues/place-holds/a%2Fb',
    });
  });
});

function setup() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    holds: TestBed.inject(PlaceHolds),
    api: TestBed.inject(ApiClientFake),
  };
}
