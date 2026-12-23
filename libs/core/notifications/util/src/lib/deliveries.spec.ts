import {
  DeliveryPreferences,
  USUAL_DELIVERY,
  deliveriesOf,
  readDeliveryPreferences,
} from './deliveries';

/** A Monday, in the time of whoever looks. */
const at = (time: string, day = 9) => new Date(`2026-03-0${day}T${time}:00`);

const preferring = (
  changes: Partial<DeliveryPreferences>,
): DeliveryPreferences => ({ ...USUAL_DELIVERY, ...changes });

describe(deliveriesOf, () => {
  it('brings everything right away when nobody asked for anything else', () => {
    expect(deliveriesOf('order.shipped', USUAL_DELIVERY, at('23:00'))).toEqual([
      { channel: 'screen', at: at('23:00') },
      { channel: 'email', at: at('23:00') },
      { channel: 'push', at: at('23:00') },
    ]);
  });

  it.each([
    ['in the evening', at('23:30', 8), at('07:00')],
    ['before sunrise', at('05:10'), at('07:00')],
  ])('lets people sleep %s', (_, now, morning) => {
    const quiet = { from: '22:00', until: '07:00' };

    expect(deliveriesOf('order.shipped', preferring({ quiet }), now)).toEqual([
      { channel: 'email', at: now },
      { channel: 'push', at: morning, waitsFor: 'quiet' },
    ]);
  });

  it('knows quiet hours in the middle of the day', () => {
    const preferences = preferring({
      quiet: { from: '12:00', until: '14:30' },
    });
    const pushAt = (now: Date) =>
      deliveriesOf('order.shipped', preferences, now).find(
        ({ channel }) => channel === 'push',
      )?.at;

    expect(pushAt(at('13:00'))).toEqual(at('14:30'));
    expect(pushAt(at('14:30'))).toEqual(at('14:30'));
  });

  it.each([
    ['daily', at('07:59', 5), at('08:00', 5)],
    ['daily', at('08:00', 5), at('08:00', 6)],
    ['weekly', at('12:00', 5), at('08:00')],
    ['weekly', at('07:00'), at('08:00')],
  ] as const)('collects emails for a %s summary', (emails, now, morning) => {
    const deliveries = deliveriesOf(
      'review.posted',
      preferring({ emails }),
      now,
    );

    expect(deliveries).toContainEqual({
      channel: 'email',
      at: morning,
      waitsFor: 'digest',
    });
  });

  it('waits until the end of a pause, and then for the morning', () => {
    const preferences = preferring({
      pausedUntil: at('23:00').toISOString(),
      quiet: { from: '22:00', until: '07:00' },
    });

    expect(deliveriesOf('offer.accepted', preferences, at('12:00', 8))).toEqual(
      [
        { channel: 'email', at: at('23:00'), waitsFor: 'pause' },
        {
          channel: 'push',
          at: new Date('2026-03-10T07:00:00'),
          waitsFor: 'quiet',
        },
      ],
    );
  });

  it('never keeps quiet about the safety of an account', () => {
    const nothing = preferring({
      channels: { ...USUAL_DELIVERY.channels, safety: [] },
      pausedUntil: at('23:00').toISOString(),
    });

    expect(
      deliveriesOf('session.new-device', nothing, at('12:00')).map(
        ({ channel }) => channel,
      ),
    ).toEqual(['screen', 'email', 'push']);
  });
});

describe(readDeliveryPreferences, () => {
  it('fills the gaps with what is usual', () => {
    expect(readDeliveryPreferences({})).toEqual(USUAL_DELIVERY);
    expect(readDeliveryPreferences(null)).toEqual(USUAL_DELIVERY);
  });

  it('keeps what it understands', () => {
    const { channels, quiet, pausedUntil } = readDeliveryPreferences({
      channels: { news: ['pigeon', 'email'], orders: [] },
      quiet: { from: '25:00', until: '07:00' },
      pausedUntil: 'soon',
    });

    expect(channels.news).toEqual(['email']);
    expect(channels.orders).toEqual([]);
    expect(channels.offers).toEqual(USUAL_DELIVERY.channels.offers);
    expect([quiet, pausedUntil]).toEqual([undefined, undefined]);
  });
});
