/** What a market can choose about this widget. */
export interface ComplaintsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const COMPLAINTS_DEFAULTS: ComplaintsOptions = {
  title: 'Questions about the terms',
  text: 'Members ask about the terms. Check that they are clear.',
  link: 'Open the terms',
  path: 'rewards/program-terms',
  canClose: true,
};

/** Fills the gaps. */
export function readComplaintsOptions(
  options: Partial<ComplaintsOptions> = {},
): ComplaintsOptions {
  return { ...COMPLAINTS_DEFAULTS, ...options };
}
