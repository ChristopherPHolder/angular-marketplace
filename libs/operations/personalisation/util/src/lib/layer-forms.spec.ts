import { idFor, namesFrom, settingsIn, switchedOff } from './layer-forms';

describe('layer forms', () => {
  it('makes ids, lists and settings of what somebody types', () => {
    expect(idFor(' Trade buyers! ')).toBe('trade-buyers');
    expect(namesFrom('a, b\n a\n')).toEqual(['a', 'b']);
    expect(switchedOff({ x: false, y: true })).toBe('x');
    expect(settingsIn('{"a":1}')).toEqual({ a: 1 });
    expect(settingsIn('[1]')).toBeUndefined();
    expect(settingsIn('nonsense')).toBeUndefined();
  });
});
