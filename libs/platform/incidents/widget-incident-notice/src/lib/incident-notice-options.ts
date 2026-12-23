/** What a market can choose about this widget. */
export interface IncidentNoticeOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const INCIDENT_NOTICE_DEFAULTS: IncidentNoticeOptions = {
  title: 'Something is wrong',
  text: 'We are looking into a problem that affects some markets.',
  link: 'Follow it',
  path: 'platform/incidents',
  canClose: true,
};

/** Fills the gaps. */
export function readIncidentNoticeOptions(
  options: Partial<IncidentNoticeOptions> = {},
): IncidentNoticeOptions {
  return { ...INCIDENT_NOTICE_DEFAULTS, ...options };
}
