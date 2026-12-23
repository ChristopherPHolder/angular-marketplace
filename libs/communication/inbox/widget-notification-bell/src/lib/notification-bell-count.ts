import { IconName } from '@marketplace/design-system/icon';

/** One number, and where it leads. */
export interface NotificationBellCount {
  readonly name: string;
  readonly icon: IconName;
  readonly path: string;
  readonly count: number;
}
