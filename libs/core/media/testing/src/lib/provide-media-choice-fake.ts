import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MediaChoice } from '@marketplace/core/media/data-access';
import { Picture } from '@marketplace/core/media/util';

/** A media library where somebody always chooses these pictures. */
export function provideMediaChoiceFake(
  ...pictures: readonly Picture[]
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: MediaChoice,
      useValue: {
        isThere: () => true,
        ask: async ({ many } = {}) => (many ? pictures : pictures.slice(0, 1)),
      } satisfies Pick<MediaChoice, 'isThere' | 'ask'>,
    },
  ]);
}
