/** What a market can choose about this widget. */
export interface MaintenanceOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly until: string;
}

export const MAINTENANCE_DEFAULTS: MaintenanceOptions = {
  title: 'We are tidying up',
  text: 'Nothing is lost: what you saved and ordered will be here again in a moment.',
  label: 'Ask us something',
  link: 'support/help',
  until: '',
};

/** Fills the gaps. */
export function readMaintenanceOptions(
  options: Partial<MaintenanceOptions> = {},
): MaintenanceOptions {
  return { ...MAINTENANCE_DEFAULTS, ...options };
}
