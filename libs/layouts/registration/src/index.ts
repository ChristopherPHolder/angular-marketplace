// Written by `npm run libraries` from the plan. Changes are overwritten.
export { layouts } from './lib/layouts';

/** What can be chosen about each layout. Only the studio asks for it. */
export const loadLayoutOptions = () =>
  import('./lib/layout-options').then((m) => m.layoutOptions);
