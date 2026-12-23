import { inject } from '@angular/core';
import { CanActivateFn, Routes } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { frameLayout } from '@marketplace/core/layout/data-access';
import { hasPages, mountArea } from '@marketplace/shell/areas';
import { StaffFrame, staffConfiguration } from '@marketplace/shell/staff';
import { StaffLook } from '@marketplace/shell/staff-look';
import { areas } from './registry/areas';

const enter: CanActivateFn = () => {
  const { configuration } = inject(MarketStore);
  inject(StaffLook).enter(staffConfiguration(configuration(), areas));
  return true;
};

/** Where the people who run a market work. None of it is downloaded by its visitors. */
export const staffRoutes: Routes = [
  {
    path: '',
    component: StaffFrame,
    canActivate: [enter],
    resolve: { frame: frameLayout },
    children: areas
      .filter((area) => area.isForStaff && hasPages(area))
      .map(mountArea),
  },
];
