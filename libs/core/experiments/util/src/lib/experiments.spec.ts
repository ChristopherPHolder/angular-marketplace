import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Experiments } from './experiments';

describe(Experiments, () => {
  it('shows the same visitor the same version every time', () => {
    const { variantFor } = createExperiments();

    expect(variantFor('ada', 'checkout')).toBe(variantFor('ada', 'checkout'));
  });

  it('splits visitors about evenly', () => {
    const { variantFor } = createExperiments();

    const inShort = Array.from({ length: 1000 }, (_, index) =>
      variantFor(`visitor-${index}`, 'checkout'),
    ).filter((variant) => variant === 'short');

    expect(inShort.length).toBeGreaterThan(400);
    expect(inShort.length).toBeLessThan(600);
  });

  it('makes other groups for another experiment', () => {
    const { variantFor } = createExperiments();

    const inBoth = Array.from({ length: 1000 }, (_, index) => [
      variantFor(`visitor-${index}`, 'checkout'),
      variantFor(`visitor-${index}`, 'hero'),
    ]).filter(([checkout, hero]) => checkout === 'short' && hero === 'short');

    expect(inBoth.length).toBeGreaterThan(180);
    expect(inBoth.length).toBeLessThan(320);
  });

  it('lets the market decide for everybody', () => {
    const { variantFor } = createExperiments({ checkout: 'short' });

    expect(variantFor('ada', 'checkout')).toBe('short');
    expect(variantFor('ben', 'checkout')).toBe('short');
  });

  it('ignores a choice that does not exist', () => {
    const { variantFor } = createExperiments({ checkout: 'removed-last-year' });

    expect(variantFor(undefined, 'checkout')).toBe('normal');
  });

  function createExperiments(chosen: Record<string, string> = {}) {
    TestBed.inject(MarketStore).use(
      mergeConfiguration({ experiments: chosen }),
    );
    const experiments = TestBed.inject(Experiments);
    return {
      variantFor: (visitor: string | undefined, experiment: string) => {
        experiments.useVisitor(visitor);
        return experiments.variantOf(experiment, ['normal', 'short']);
      },
    };
  }
});
