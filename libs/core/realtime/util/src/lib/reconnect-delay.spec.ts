import { reconnectDelay } from './reconnect-delay';

describe(reconnectDelay, () => {
  it('waits longer after every failure', () => {
    const latest = () => 1;

    expect(reconnectDelay(1, latest)).toBe(1000);
    expect(reconnectDelay(2, latest)).toBe(2000);
    expect(reconnectDelay(5, latest)).toBe(16_000);
  });

  it('never waits more than a minute', () => {
    expect(reconnectDelay(50, () => 1)).toBe(60_000);
  });

  it('spreads out browsers that failed together', () => {
    expect(reconnectDelay(3, () => 0)).toBe(2000);
    expect(reconnectDelay(3, () => 0.5)).toBe(3000);
  });
});
