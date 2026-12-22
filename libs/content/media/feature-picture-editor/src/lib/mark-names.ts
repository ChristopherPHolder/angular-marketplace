import { IconName } from '@marketplace/design-system/icon';
import { MarkKind } from '@marketplace/content/media/util';

/** What people call the things they draw. In English, for the `text` pipe. */
export const MARK_NAMES: Readonly<
  Record<MarkKind, { readonly label: string; readonly icon: IconName }>
> = {
  arrow: { label: 'Arrow', icon: 'arrow-right' },
  box: { label: 'Frame', icon: 'expand' },
  circle: { label: 'Circle', icon: 'globe' },
  text: { label: 'Text', icon: 'edit' },
  number: { label: 'Number', icon: 'list' },
  hide: { label: 'Make unreadable', icon: 'eye-off' },
};
