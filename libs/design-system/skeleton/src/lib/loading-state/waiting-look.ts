import { InjectionToken } from '@angular/core';

export type WaitingLook = 'skeleton' | 'spinner' | 'progress-bar';

/** How everything that loads looks, for an app that lets somebody choose. */
export const WAITING_LOOK = new InjectionToken<() => WaitingLook>(
  'WaitingLook',
  { factory: () => () => 'skeleton' },
);
