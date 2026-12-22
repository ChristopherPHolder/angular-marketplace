import { fillIn } from './fill-in';

describe(fillIn, () => {
  it('leaves a placeholder without a value, so the mistake is visible', () => {
    expect(fillIn('Hello {name}')).toBe('Hello {name}');
  });
});
