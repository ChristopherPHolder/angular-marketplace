/** What a market can choose about this widget. */
export interface NewRecallsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const NEW_RECALLS_DEFAULTS: NewRecallsOptions = {
  title: 'New recalls',
  text: 'A new recall needs its listings checked today.',
  link: 'Open recalls',
  path: 'trust-safety/product-recalls',
  canClose: true,
};

/** Fills the gaps. */
export function readNewRecallsOptions(
  options: Partial<NewRecallsOptions> = {},
): NewRecallsOptions {
  return { ...NEW_RECALLS_DEFAULTS, ...options };
}
