// @vitest-environment node
import { presets, widgetSettings } from './built-blocks';
import { lost } from './option-problems';

describe('widgets that are another one with options of its own', () => {
  it('say nothing the other one doesn’t understand', async () => {
    const problems = await Promise.all(
      presets.map(async ({ name, options }) => {
        const settings = await widgetSettings[name]();
        const read = settings.toOptions(settings.toAnswers({}));
        return lost(options, read).map((path) => `${name}: ${path}`);
      }),
    );

    expect(presets.length).toBeGreaterThan(0);
    expect(problems.flat()).toEqual([]);
  });
});
