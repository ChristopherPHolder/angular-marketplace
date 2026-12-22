import { inject } from '@angular/core';
import { ActionHandler } from '@marketplace/core/actions/util';
import { WayBack } from './way-back';

/** Answers `company.switch`: asks for whom somebody acts from now on. */
export const companySwitch: ActionHandler = (params) =>
  inject(WayBack).detour('/choose-a-company', params);
