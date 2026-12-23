/** What a market can choose about this widget. */
export interface NextAppointmentsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_APPOINTMENTS_DEFAULTS: NextAppointmentsOptions = {
  title: 'Next appointment',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextAppointmentsOptions(
  options: Partial<NextAppointmentsOptions> = {},
): NextAppointmentsOptions {
  return { ...NEXT_APPOINTMENTS_DEFAULTS, ...options };
}
