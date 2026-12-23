// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('facilities/home')],
    data: { domainPermission: 'facilities.home.view' },
    loadChildren: () =>
      import('@marketplace/facilities/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'equipment',
    canMatch: [moduleGuard('facilities/equipment')],
    data: { domainPermission: 'facilities.equipment.view' },
    loadChildren: () =>
      import('@marketplace/facilities/equipment/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'preventive',
    canMatch: [moduleGuard('facilities/preventive')],
    data: { domainPermission: 'facilities.preventive.view' },
    loadChildren: () =>
      import('@marketplace/facilities/preventive/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'contractors',
    canMatch: [moduleGuard('facilities/contractors')],
    data: { domainPermission: 'facilities.contractors.view' },
    loadChildren: () =>
      import('@marketplace/facilities/contractors/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spaces',
    canMatch: [moduleGuard('facilities/spaces')],
    data: { domainPermission: 'facilities.spaces.view' },
    loadChildren: () =>
      import('@marketplace/facilities/spaces/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'energy',
    canMatch: [moduleGuard('facilities/energy')],
    data: { domainPermission: 'facilities.energy.view' },
    loadChildren: () =>
      import('@marketplace/facilities/energy/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'safety-walks',
    canMatch: [moduleGuard('facilities/safety-walks')],
    data: { domainPermission: 'facilities.safety-walks.view' },
    loadChildren: () =>
      import('@marketplace/facilities/safety-walks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'keys-and-badges',
    canMatch: [moduleGuard('facilities/keys-and-badges')],
    data: { domainPermission: 'facilities.keys-and-badges.view' },
    loadChildren: () =>
      import('@marketplace/facilities/keys-and-badges/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'visitors-log',
    canMatch: [moduleGuard('facilities/visitors-log')],
    data: { domainPermission: 'facilities.visitors-log.view' },
    loadChildren: () =>
      import('@marketplace/facilities/visitors-log/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cleaning',
    canMatch: [moduleGuard('facilities/cleaning')],
    data: { domainPermission: 'facilities.cleaning.view' },
    loadChildren: () =>
      import('@marketplace/facilities/cleaning/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spare-supplies',
    canMatch: [moduleGuard('facilities/spare-supplies')],
    data: { domainPermission: 'facilities.spare-supplies.view' },
    loadChildren: () =>
      import('@marketplace/facilities/spare-supplies/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'building-incidents',
    canMatch: [moduleGuard('facilities/building-incidents')],
    data: { domainPermission: 'facilities.building-incidents.view' },
    loadChildren: () =>
      import('@marketplace/facilities/building-incidents/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
