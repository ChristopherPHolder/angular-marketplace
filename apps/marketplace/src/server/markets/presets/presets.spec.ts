// @vitest-environment node
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { problemsOf } from '../../testing/configuration-problems';
import { readPlan } from '../../testing/plan';
import * as presets from './index';

const ALL = Object.values(presets);

describe('presets', () => {
  it('are the ones in the plan', () => {
    expect(ALL.map(({ name }) => name).sort()).toEqual(
      [...readPlan().presets].sort(),
    );
  });

  it.each(ALL)('$name names only what the plan has', ({ configuration }) => {
    expect(problemsOf(mergeConfiguration(configuration))).toEqual([]);
  });
});
