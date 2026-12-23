/** What a market can choose about this widget. */
export interface MeasuredCurveOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MEASURED_CURVE_DEFAULTS: MeasuredCurveOptions = {
  title: 'As measured',
  attribute: 'measured-curve',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readMeasuredCurveOptions(
  options: Partial<MeasuredCurveOptions> = {},
): MeasuredCurveOptions {
  return { ...MEASURED_CURVE_DEFAULTS, ...options };
}
