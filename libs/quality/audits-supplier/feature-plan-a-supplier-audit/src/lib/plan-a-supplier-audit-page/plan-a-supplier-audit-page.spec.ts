import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAuditsSupplierFakes } from '@marketplace/quality/audits-supplier/testing';
import { PlanASupplierAuditPage } from '../plan-a-supplier-audit-page/plan-a-supplier-audit-page';

describe(PlanASupplierAuditPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Supplier to audit': 'Harbour',
      'Visit date': '2026-04-02',
      Focus: 'Quality system',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the audit' }),
    );

    expect(await screen.findByText('The audit is planned.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/audits-supplier/plan-a-supplier-audit' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the audit' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Supplier to audit': 'Harbour',
      'Visit date': '2026-04-02',
      Focus: 'Quality system',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the audit' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideAuditsSupplierFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanASupplierAuditPage);
    return api;
  }
});
