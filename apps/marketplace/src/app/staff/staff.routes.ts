import { inject } from '@angular/core';
import {
  CanActivateFn,
  RedirectFunction,
  Router,
  Routes,
} from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { frameLayout } from '@marketplace/core/layout/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { BuildingBlocks } from '@marketplace/studio/markets/data-access';
import { Area, mountArea } from '../areas/mount-area';
import { areas } from '../registry/areas';
import { AppBuildingBlocks } from './app-building-blocks';
import { isStaffArea } from './staff-areas';
import { staffConfiguration } from './staff-configuration';
import { StaffFrame } from './staff-frame/staff-frame';
import { StaffLook } from './staff-look';

const enter: CanActivateFn = () => {
  const { configuration } = inject(MarketStore);
  inject(StaffLook).enter(staffConfiguration(configuration()));
  return true;
};

/** `/market/studio` leads to the first part of it this person can open. */
const firstOf =
  ({ path, domains }: Area): RedirectFunction =>
  () => {
    const permissions = inject(Permissions);
    const { market } = inject(MarketStore).configuration();
    const open =
      domains.find((domain) => permissions.can(`${path}.${domain}.view`)) ??
      domains[0];
    return inject(Router).createUrlTree(['/', market, path, open]);
  };

/** Where the people who run a market work. None of it is downloaded by its visitors. */
export const staffRoutes: Routes = [
  {
    path: '',
    component: StaffFrame,
    canActivate: [enter],
    resolve: { frame: frameLayout },
    providers: [
      AppBuildingBlocks,
      { provide: BuildingBlocks, useExisting: AppBuildingBlocks },
    ],
    children: areas
      .filter(({ path }) => isStaffArea(path))
      .flatMap((area) => [
        { path: area.path, pathMatch: 'full', redirectTo: firstOf(area) },
        mountArea(area),
      ]),
  },
];
