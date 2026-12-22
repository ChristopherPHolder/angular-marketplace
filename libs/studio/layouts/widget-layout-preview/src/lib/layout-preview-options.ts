/** What can be chosen about this widget. */
export interface LayoutPreviewOptions {
  /** Whether other changes of the draft show as well. */
  readonly changes: 'only layouts' | 'the whole draft';
}

export const readLayoutPreviewOptions = ({
  changes = 'the whole draft',
}: Partial<LayoutPreviewOptions> = {}): LayoutPreviewOptions => ({ changes });
