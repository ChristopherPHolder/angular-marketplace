import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { WayBack } from './way-back';

/** Answers `sign-in.start`: opens “sign in”, and comes back afterwards. */
export const signInStart: ActionHandler = (params) =>
  inject(WayBack).detour('', params);
