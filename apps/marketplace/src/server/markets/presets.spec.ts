// @vitest-environment node
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { problemsOf } from '../testing/configuration-problems';
import { optionProblemsOf } from '../testing/option-problems';
import { readPlan } from '../testing/plan';
import { presets } from '@marketplace/server/markets';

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

  it.each(ALL)(
    '$name gives layouts options they know',
    async ({ configuration }) => {
      const merged = mergeConfiguration(configuration);

      expect(await optionProblemsOf(merged)).toEqual([]);
    },
  );
});
