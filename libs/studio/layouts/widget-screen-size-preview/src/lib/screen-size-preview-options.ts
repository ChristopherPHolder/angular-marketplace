export type ScreenToPreview = 'phone' | 'desktop';

/** What can be chosen about this widget. */
export interface ScreenSizePreviewOptions {
  /** The one that is open at first, where only one fits. */
  readonly startWith: ScreenToPreview;
}

export const readScreenSizePreviewOptions = ({
  startWith = 'phone',
}: Partial<ScreenSizePreviewOptions> = {}): ScreenSizePreviewOptions => ({
  startWith,
});
