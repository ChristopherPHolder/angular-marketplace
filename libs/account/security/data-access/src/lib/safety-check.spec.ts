import { Device } from '@marketplace/core/authentication/util';
import { checkSafety } from './safety-check';

const NOW = Date.parse('2026-03-09T12:00:00Z');

describe(checkSafety, () => {
  it('asks for a second step first, and not yet for codes', () => {
    const points = checkSafety({ isOn: false, codesLeft: 0 }, [], NOW);

    expect(points.map(({ topic, isFine }) => [topic, isFine])).toEqual([
      ['second-step', false],
      ['devices', true],
    ]);
  });

  it.each([
    [8, true],
    [3, true],
    [2, false],
  ])('with %d recovery codes left is fine: %s', (codesLeft, isFine) => {
    const points = checkSafety({ isOn: true, codesLeft }, [], NOW);

    expect(points).toContainEqual({
      topic: 'recovery-codes',
      isFine,
      count: codesLeft,
    });
  });

  it('counts the devices nobody used for a month, but not this one', () => {
    const points = checkSafety(
      { isOn: true, codesLeft: 8 },
      [
        device({ lastSeenAt: '2026-01-02T12:00:00Z', isThisOne: true }),
        device({ lastSeenAt: '2026-01-02T12:00:00Z' }),
        device({ lastSeenAt: '2026-03-01T12:00:00Z' }),
      ],
      NOW,
    );

    expect(points).toContainEqual({
      topic: 'devices',
      isFine: false,
      count: 1,
    });
  });

  function device(changes: Partial<Device>): Device {
    return {
      id: 'phone',
      browser: 'Safari',
      system: 'iPhone',
      kind: 'phone',
      isThisOne: false,
      openedAt: '2026-01-01T12:00:00Z',
      lastSeenAt: '2026-03-09T12:00:00Z',
      ...changes,
    };
  }
});
