import { TestBed } from '@angular/core/testing';
import { Experiments } from '@marketplace/core/experiments/util';
import { provideExperimentsFake } from './experiments-fake';

describe(provideExperimentsFake, () => {
  it('shows the version the test chose', () => {
    const experiments = createExperiments({ checkout: 'short' });

    expect(experiments.variantOf('checkout', ['normal', 'short'])).toBe(
      'short',
    );
  });

  it('shows the normal version of everything else', () => {
    const experiments = createExperiments({ checkout: 'short' });

    expect(experiments.variantOf('hero', ['image', 'video'])).toBe('image');
  });

  it('refuses a version that was renamed since the test was written', () => {
    const experiments = createExperiments({ checkout: 'brief' });

    expect(() =>
      experiments.variantOf('checkout', ['normal', 'short']),
    ).toThrow('"checkout" has no "brief", only: normal, short');
  });

  function createExperiments(variants: Record<string, string>) {
    TestBed.configureTestingModule({
      providers: [provideExperimentsFake(variants)],
    });
    return TestBed.inject(Experiments);
  }
});
