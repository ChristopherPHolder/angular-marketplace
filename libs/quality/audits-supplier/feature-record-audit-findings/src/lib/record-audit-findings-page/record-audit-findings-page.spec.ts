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
import { RecordAuditFindingsPage } from '../record-audit-findings-page/record-audit-findings-page';

describe(RecordAuditFindingsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Audited supplier': 'Harbour', 'Score out of 100': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the findings' }),
    );

    expect(await screen.findByText('The findings are on file.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/audits-supplier/record-audit-findings' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the findings' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Audited supplier': 'Harbour', 'Score out of 100': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the findings' }),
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
    TestBed.createComponent(RecordAuditFindingsPage);
    return api;
  }
});
