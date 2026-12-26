// @vitest-environment node
import { Schema } from 'effect';
import { openFields } from './schemas';

describe('what a form can send', () => {
  const isFine = Schema.is(openFields);

  it('can be a workflow with conditions', () => {
    const rules = [{ field: 'total', is: 'more', value: 500 }];
    const definition = { steps: [{ id: 's2', settings: { rules } }] };

    expect(isFine({ definition })).toBe(true);
  });

  it('can’t go on without end', () => {
    const nested = Array.from({ length: 40 }).reduce(
      (inner: object) => ({ inner }),
      {},
    );

    expect(isFine(nested)).toBe(false);
  });
});
