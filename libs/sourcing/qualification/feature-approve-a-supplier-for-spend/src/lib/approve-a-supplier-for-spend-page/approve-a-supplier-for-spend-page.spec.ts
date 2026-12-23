import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideQualificationFakes } from '@marketplace/sourcing/qualification/testing';
import { ApproveASupplierForSpendPage } from '../approve-a-supplier-for-spend-page/approve-a-supplier-for-spend-page';

describe(ApproveASupplierForSpendPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Supplier: 'Harbour',
      Decision: 'Approved',
      'Review on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
    );

    expect(
      await screen.findByText('Recorded. Buyers see it at once.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/qualification/approve-a-supplier-for-spend' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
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
      Supplier: 'Harbour',
      Decision: 'Approved',
      'Review on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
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
        provideQualificationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ApproveASupplierForSpendPage);
    return api;
  }
});
