/** What a market can choose about this widget. */
export interface QualificationsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUALIFICATIONS_DEFAULTS: QualificationsOptions = {
  title: 'Qualifications',
  attribute: 'qualifications',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readQualificationsOptions(
  options: Partial<QualificationsOptions> = {},
): QualificationsOptions {
  return { ...QUALIFICATIONS_DEFAULTS, ...options };
}
