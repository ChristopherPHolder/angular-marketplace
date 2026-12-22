import {
  EnvironmentProviders,
  Service,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  signal,
} from '@angular/core';
import { Experiments, Variants } from '@marketplace/core/experiments/util';

/** Shows the normal version of everything, unless the test chooses another. */
@Service({ autoProvided: false })
export class ExperimentsFake extends Experiments {
  private readonly chosen = signal<Readonly<Record<string, string>>>({});

  override variantOf<const Name extends string>(
    experiment: string,
    variants: Variants<Name>,
  ): Name {
    const chosen = this.chosen()[experiment];
    if (chosen === undefined) return variants[0];
    const variant = variants.find((name) => name === chosen);
    if (variant) return variant;
    throw new Error(
      `"${experiment}" has no "${chosen}", only: ${variants.join(', ')}`,
    );
  }

  choose(experiment: string, variant: string): void {
    this.chosen.update((chosen) => ({ ...chosen, [experiment]: variant }));
  }
}

/** `provideExperimentsFake({ checkout: 'short' })` */
export function provideExperimentsFake(
  variants: Readonly<Record<string, string>> = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    ExperimentsFake,
    { provide: Experiments, useExisting: ExperimentsFake },
    provideEnvironmentInitializer(() => {
      const fake = inject(ExperimentsFake);
      for (const [experiment, variant] of Object.entries(variants)) {
        fake.choose(experiment, variant);
      }
    }),
  ]);
}
