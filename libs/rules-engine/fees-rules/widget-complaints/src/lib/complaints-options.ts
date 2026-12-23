/** What a market can choose about this widget. */
export interface ComplaintsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const COMPLAINTS_DEFAULTS: ComplaintsOptions = {
  title: 'Complaints about fees',
  text: 'Check the fees that buyers complain about.',
  link: 'Review fees',
  path: 'rules-engine/fees-rules',
  canClose: true,
};

/** Fills the gaps. */
export function readComplaintsOptions(
  options: Partial<ComplaintsOptions> = {},
): ComplaintsOptions {
  return { ...COMPLAINTS_DEFAULTS, ...options };
}
