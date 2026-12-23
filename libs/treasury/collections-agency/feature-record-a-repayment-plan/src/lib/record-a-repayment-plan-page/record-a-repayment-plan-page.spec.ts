import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCollectionsAgencyFakes } from '@marketplace/treasury/collections-agency/testing';
import { RecordARepaymentPlanPage } from '../record-a-repayment-plan-page/record-a-repayment-plan-page';

describe(RecordARepaymentPlanPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Debtor name': 'Harbour',
      'Monthly instalment': 5,
      'First payment on': '2026-04-02',
      'Number of instalments': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the plan' }),
    );

    expect(await screen.findByText('The plan is on file.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/collections-agency/record-a-repayment-plan' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the plan' }),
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
      'Debtor name': 'Harbour',
      'Monthly instalment': 5,
      'First payment on': '2026-04-02',
      'Number of instalments': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the plan' }),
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
        provideCollectionsAgencyFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RecordARepaymentPlanPage);
    return api;
  }
});
