import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { WayBack } from './way-back';

/** Answers `identity.confirm`: asks whether it is still them before something sensitive. */
export const identityConfirm: ActionHandler = (params) =>
  inject(WayBack).detour('/confirm-identity', params);
