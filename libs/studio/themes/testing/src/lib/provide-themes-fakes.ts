import { EnvironmentProviders } from '@angular/core';
import { Theme } from '@marketplace/core/theming/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';

export interface ThemesSeed {
  /** What the market chose so far. */
  readonly theme?: Theme;
  readonly permissions?: readonly string[];
}

/** A market with a theme, whose backend lives in memory. */
export function provideThemesFakes({
  theme,
  permissions,
}: ThemesSeed = {}): EnvironmentProviders {
  return provideMarketsFakes({
    permissions,
    ...(theme && {
      configuration: { theme: { ...theme } as Record<string, string> },
    }),
  });
}
