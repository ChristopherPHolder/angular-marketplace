// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('rules-engine/home')],
    data: { domainPermission: 'rules-engine.home.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fact-models',
    canMatch: [moduleGuard('rules-engine/fact-models')],
    data: { domainPermission: 'rules-engine.fact-models.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/fact-models/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'simulation',
    canMatch: [moduleGuard('rules-engine/simulation')],
    data: { domainPermission: 'rules-engine.simulation.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/simulation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'rule-approvals',
    canMatch: [moduleGuard('rules-engine/rule-approvals')],
    data: { domainPermission: 'rules-engine.rule-approvals.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/rule-approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'rule-releases',
    canMatch: [moduleGuard('rules-engine/rule-releases')],
    data: { domainPermission: 'rules-engine.rule-releases.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/rule-releases/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'eligibility',
    canMatch: [moduleGuard('rules-engine/eligibility')],
    data: { domainPermission: 'rules-engine.eligibility.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/eligibility/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fees-rules',
    canMatch: [moduleGuard('rules-engine/fees-rules')],
    data: { domainPermission: 'rules-engine.fees-rules.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/fees-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'limits',
    canMatch: [moduleGuard('rules-engine/limits')],
    data: { domainPermission: 'rules-engine.limits.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/limits/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'routing-rules',
    canMatch: [moduleGuard('rules-engine/routing-rules')],
    data: { domainPermission: 'rules-engine.routing-rules.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/routing-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'notifications-logic',
    canMatch: [moduleGuard('rules-engine/notifications-logic')],
    data: { domainPermission: 'rules-engine.notifications-logic.view' },
    loadChildren: () =>
      import(
        '@marketplace/rules-engine/notifications-logic/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'rule-library',
    canMatch: [moduleGuard('rules-engine/rule-library')],
    data: { domainPermission: 'rules-engine.rule-library.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/rule-library/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'decision-log',
    canMatch: [moduleGuard('rules-engine/decision-log')],
    data: { domainPermission: 'rules-engine.decision-log.view' },
    loadChildren: () =>
      import('@marketplace/rules-engine/decision-log/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
