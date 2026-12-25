// @vitest-environment node
import { bookingMother } from '@marketplace/entities/booking/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { servicesServer } from './services-server';

describe('handovers', () => {
  it('signs the start and then the end, each of them once', async () => {
    const { signedIn } = await createServer();
    const sign = (moment: string) =>
      signedIn('ada').post('/rentals/demo:van/handover', {
        moment,
        marks: [{ point: 'Outside', note: 'A scratch' }],
        pictures: 1,
      });

    expect((await sign('giveBack')).statusCode).toBe(409);
    expect((await sign('pickUp')).json()).toEqual({
      pickUp: {
        at: '2026-03-09T12:00:00.000Z',
        marks: [{ point: 'Outside', note: 'A scratch' }],
        pictures: 1,
      },
    });
    expect((await sign('pickUp')).statusCode).toBe(409);
    expect((await sign('giveBack')).statusCode).toBe(201);
    expect(
      Object.keys(
        (await signedIn('ada').get('/rentals/demo:van/handover')).json(),
      ),
    ).toEqual(['pickUp', 'giveBack']);
  });

  it('is only for whoever borrowed it, and not before it starts', async () => {
    const { signedIn } = await createServer();
    const check = { moment: 'pickUp', marks: [], pictures: 0 };

    expect(
      (await signedIn('ben').get('/rentals/demo:van/handover')).statusCode,
    ).toBe(404);
    expect(
      (await signedIn('ada').post('/rentals/demo:boat/handover', check))
        .statusCode,
    ).toBe(409);
  });

  function createServer() {
    vi.useFakeTimers({
      toFake: ['Date'],
      now: Date.parse('2026-03-09T12:00Z'),
    });
    onTestFinished(() => void vi.useRealTimers());
    return createPluginServer(servicesServer, {
      items: {
        booking: [
          rental('demo:van', '2026-03-09T14:00:00Z'),
          rental('demo:boat', '2026-03-20T14:00:00Z'),
        ],
      },
    });
  }
});

const rental = (id: string, startsAt: string) =>
  bookingMother.build({
    id,
    kind: 'stay',
    status: 'confirmed',
    guestId: 'demo:ada',
    startsAt,
    endsAt: '2026-03-25T10:00:00Z',
  });
