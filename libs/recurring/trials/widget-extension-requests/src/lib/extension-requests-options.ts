/** What a market can choose about this widget. */
export interface ExtensionRequestsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const EXTENSION_REQUESTS_DEFAULTS: ExtensionRequestsOptions = {
  title: 'Extending a trial',
  text: 'One extension of a week, if the person has used the product.',
  link: 'See trials',
  path: 'recurring/trials',
  canClose: true,
};

/** Fills the gaps. */
export function readExtensionRequestsOptions(
  options: Partial<ExtensionRequestsOptions> = {},
): ExtensionRequestsOptions {
  return { ...EXTENSION_REQUESTS_DEFAULTS, ...options };
}
