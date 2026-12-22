// Written by `npm run libraries` from the plan. Changes are overwritten.
import { OptionsDeclaration } from '@marketplace/core/layout/util';

/** What a market can choose about each layout, by `<kind>/<name>`. */
export const layoutOptions: Readonly<
  Record<string, () => Promise<OptionsDeclaration>>
> = {};
