/** What a market can choose about this widget. */
export interface FinishPickerOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FINISH_PICKER_DEFAULTS: FinishPickerOptions = {
  title: 'Choose a finish',
  attribute: 'finishes',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readFinishPickerOptions(
  options: Partial<FinishPickerOptions> = {},
): FinishPickerOptions {
  return { ...FINISH_PICKER_DEFAULTS, ...options };
}
