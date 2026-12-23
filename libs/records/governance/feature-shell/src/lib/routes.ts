import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Rules and safety: the records of the market.
 * Only for people with `records.governance.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'governance',
  entries: [
    {
      kind: 'abuse-report',
      path: 'abuse-reports',
      page: 'abuse-report-record',
      label: 'Report',
      labelMany: 'Reports',
    },
    {
      kind: 'case',
      path: 'cases',
      page: 'case-record',
      label: 'Case',
      labelMany: 'Cases',
    },
    {
      kind: 'approval-rule',
      path: 'approval-rules',
      page: 'approval-rule-record',
      label: 'Approval rule',
      labelMany: 'Approval rules',
    },
    {
      kind: 'business-rule',
      path: 'business-rules',
      page: 'business-rule-record',
      label: 'Rule',
      labelMany: 'Rules',
    },
    {
      kind: 'policy',
      path: 'policies',
      page: 'policy-record',
      label: 'Policy',
      labelMany: 'Policies',
    },
    {
      kind: 'certificate',
      path: 'certificates',
      page: 'certificate-record',
      label: 'Certificate',
      labelMany: 'Certificates',
    },
    {
      kind: 'incident',
      path: 'incidents',
      page: 'incident-record',
      label: 'Incident',
      labelMany: 'Incidents',
    },
    {
      kind: 'form',
      path: 'forms',
      page: 'form-record',
      label: 'Form',
      labelMany: 'Forms',
    },
    {
      kind: 'form-answer',
      path: 'form-answers',
      page: 'form-answer-record',
      label: 'Answer',
      labelMany: 'Answers',
    },
  ],
});
