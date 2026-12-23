import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Rules and safety: the records of the market.
 * Only for people with `records.governance.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.governance.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'abuse-reports' },
      {
        path: 'abuse-reports',
        title: 'Reports',
        resolve: { page: pageLayout('records/governance/abuse-reports') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-abuse-reports'
            )
          ).AbuseReportsPage,
      },
      {
        path: 'abuse-reports/:id',
        title: 'Report',
        resolve: { page: pageLayout('records/governance/abuse-report-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-abuse-report-record'
            )
          ).AbuseReportRecordPage,
      },
      {
        path: 'cases',
        title: 'Cases',
        resolve: { page: pageLayout('records/governance/cases') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-cases'))
            .CasesPage,
      },
      {
        path: 'cases/:id',
        title: 'Case',
        resolve: { page: pageLayout('records/governance/case-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-case-record'))
            .CaseRecordPage,
      },
      {
        path: 'approval-rules',
        title: 'Approval rules',
        resolve: { page: pageLayout('records/governance/approval-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-approval-rules'
            )
          ).ApprovalRulesPage,
      },
      {
        path: 'approval-rules/:id',
        title: 'Approval rule',
        resolve: {
          page: pageLayout('records/governance/approval-rule-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-approval-rule-record'
            )
          ).ApprovalRuleRecordPage,
      },
      {
        path: 'business-rules',
        title: 'Rules',
        resolve: { page: pageLayout('records/governance/business-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-business-rules'
            )
          ).BusinessRulesPage,
      },
      {
        path: 'business-rules/:id',
        title: 'Rule',
        resolve: {
          page: pageLayout('records/governance/business-rule-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-business-rule-record'
            )
          ).BusinessRuleRecordPage,
      },
      {
        path: 'policies',
        title: 'Policies',
        resolve: { page: pageLayout('records/governance/policies') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-policies'))
            .PoliciesPage,
      },
      {
        path: 'policies/:id',
        title: 'Policy',
        resolve: { page: pageLayout('records/governance/policy-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-policy-record'
            )
          ).PolicyRecordPage,
      },
      {
        path: 'certificates',
        title: 'Certificates',
        resolve: { page: pageLayout('records/governance/certificates') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-certificates'))
            .CertificatesPage,
      },
      {
        path: 'certificates/:id',
        title: 'Certificate',
        resolve: { page: pageLayout('records/governance/certificate-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-certificate-record'
            )
          ).CertificateRecordPage,
      },
      {
        path: 'incidents',
        title: 'Incidents',
        resolve: { page: pageLayout('records/governance/incidents') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-incidents'))
            .IncidentsPage,
      },
      {
        path: 'incidents/:id',
        title: 'Incident',
        resolve: { page: pageLayout('records/governance/incident-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-incident-record'
            )
          ).IncidentRecordPage,
      },
      {
        path: 'forms',
        title: 'Forms',
        resolve: { page: pageLayout('records/governance/forms') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-forms'))
            .FormsPage,
      },
      {
        path: 'forms/:id',
        title: 'Form',
        resolve: { page: pageLayout('records/governance/form-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-form-record'))
            .FormRecordPage,
      },
      {
        path: 'form-answers',
        title: 'Answers',
        resolve: { page: pageLayout('records/governance/form-answers') },
        loadComponent: async () =>
          (await import('@marketplace/records/governance/feature-form-answers'))
            .FormAnswersPage,
      },
      {
        path: 'form-answers/:id',
        title: 'Answer',
        resolve: { page: pageLayout('records/governance/form-answer-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/governance/feature-form-answer-record'
            )
          ).FormAnswerRecordPage,
      },
    ],
  },
];
