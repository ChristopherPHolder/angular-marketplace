import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { abuseReportTitle } from '@marketplace/entities/abuse-report/model';
import {
  abuseReportMother,
  provideAbuseReportRepositoryFake,
  AbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  caseMother,
  provideCaseRepositoryFake,
  CaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { approvalRuleTitle } from '@marketplace/entities/approval-rule/model';
import {
  approvalRuleMother,
  provideApprovalRuleRepositoryFake,
  ApprovalRuleRepositoryFake,
} from '@marketplace/entities/approval-rule/testing';
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
  BusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  policyMother,
  providePolicyRepositoryFake,
  PolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { certificateTitle } from '@marketplace/entities/certificate/model';
import {
  certificateMother,
  provideCertificateRepositoryFake,
  CertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  incidentMother,
  provideIncidentRepositoryFake,
  IncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';
import { formTitle } from '@marketplace/entities/form/model';
import {
  formMother,
  provideFormRepositoryFake,
  FormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { formAnswerTitle } from '@marketplace/entities/form-answer/model';
import {
  formAnswerMother,
  provideFormAnswerRepositoryFake,
  FormAnswerRepositoryFake,
} from '@marketplace/entities/form-answer/testing';
import { routes } from './routes';

describe('routes of records/governance', () => {
  it('list abuse-reports and open one of them', async () => {
    const one = abuseReportMother.build();
    const harness = await openMarket(provideAbuseReportRepositoryFake());
    TestBed.inject(AbuseReportRepositoryFake).setAbuseReports([one]);

    await harness.navigateByUrl('/abuse-reports');
    expect(
      (await screen.findAllByText(abuseReportTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/abuse-reports/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: abuseReportTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list cases and open one of them', async () => {
    const one = caseMother.build();
    const harness = await openMarket(provideCaseRepositoryFake());
    TestBed.inject(CaseRepositoryFake).setCases([one]);

    await harness.navigateByUrl('/cases');
    expect((await screen.findAllByText(caseTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/cases/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: caseTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list approval-rules and open one of them', async () => {
    const one = approvalRuleMother.build();
    const harness = await openMarket(provideApprovalRuleRepositoryFake());
    TestBed.inject(ApprovalRuleRepositoryFake).setApprovalRules([one]);

    await harness.navigateByUrl('/approval-rules');
    expect(
      (await screen.findAllByText(approvalRuleTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/approval-rules/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: approvalRuleTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list business-rules and open one of them', async () => {
    const one = businessRuleMother.build();
    const harness = await openMarket(provideBusinessRuleRepositoryFake());
    TestBed.inject(BusinessRuleRepositoryFake).setBusinessRules([one]);

    await harness.navigateByUrl('/business-rules');
    expect(
      (await screen.findAllByText(businessRuleTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/business-rules/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: businessRuleTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list policies and open one of them', async () => {
    const one = policyMother.build();
    const harness = await openMarket(providePolicyRepositoryFake());
    TestBed.inject(PolicyRepositoryFake).setPolicies([one]);

    await harness.navigateByUrl('/policies');
    expect(
      (await screen.findAllByText(policyTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/policies/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: policyTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list certificates and open one of them', async () => {
    const one = certificateMother.build();
    const harness = await openMarket(provideCertificateRepositoryFake());
    TestBed.inject(CertificateRepositoryFake).setCertificates([one]);

    await harness.navigateByUrl('/certificates');
    expect(
      (await screen.findAllByText(certificateTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/certificates/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: certificateTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list incidents and open one of them', async () => {
    const one = incidentMother.build();
    const harness = await openMarket(provideIncidentRepositoryFake());
    TestBed.inject(IncidentRepositoryFake).setIncidents([one]);

    await harness.navigateByUrl('/incidents');
    expect(
      (await screen.findAllByText(incidentTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/incidents/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: incidentTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list forms and open one of them', async () => {
    const one = formMother.build();
    const harness = await openMarket(provideFormRepositoryFake());
    TestBed.inject(FormRepositoryFake).setForms([one]);

    await harness.navigateByUrl('/forms');
    expect((await screen.findAllByText(formTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/forms/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: formTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list form-answers and open one of them', async () => {
    const one = formAnswerMother.build();
    const harness = await openMarket(provideFormAnswerRepositoryFake());
    TestBed.inject(FormAnswerRepositoryFake).setFormAnswers([one]);

    await harness.navigateByUrl('/form-answers');
    expect(
      (await screen.findAllByText(formAnswerTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/form-answers/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: formAnswerTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake(
          'records.governance.view',
          'records.governance.manage',
        ),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
