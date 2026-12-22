/** What can be chosen about this widget. */
export interface WidgetPickerOptions {
  readonly shows: 'every widget' | 'widgets on no page yet';
}

export const readWidgetPickerOptions = ({
  shows = 'every widget',
}: Partial<WidgetPickerOptions> = {}): WidgetPickerOptions => ({ shows });
