/**
 * What each type of library may use. ESLint checks it between projects, and
 * `npm run libraries` between the parts inside one, which ESLint can't see.
 */
export const MAY_USE = {
  // Lists what there is. Only the app may use it, which has every type.
  registration: ['shell', 'widget', 'ui', 'data-access', 'util'],
  // Most routes say how a kind of thing looks, and a shared page shows it.
  shell: ['feature', 'ui', 'data-access', 'util', 'testing'],
  feature: ['ui', 'data-access', 'util', 'testing'],
  widget: ['ui', 'data-access', 'util', 'testing'],
  ui: ['ui', 'util', 'testing'],
  'data-access': ['data-access', 'contract', 'util', 'testing'],
  // Sources too. That they know nothing of the rest is up to their layer.
  server: ['server', 'contract', 'util', 'testing'],
  testing: ['testing', 'server', 'data-access', 'contract', 'util'],
  contract: ['util'],
  util: ['util'],
};
