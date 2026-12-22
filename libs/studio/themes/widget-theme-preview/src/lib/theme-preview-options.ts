/** What can be chosen about this widget. */
export interface ThemePreviewOptions {
  /** Whether other changes of the draft show as well. */
  readonly changes: 'only the theme' | 'the whole draft';
}

export const readThemePreviewOptions = ({
  changes = 'only the theme',
}: Partial<ThemePreviewOptions> = {}): ThemePreviewOptions => ({ changes });
