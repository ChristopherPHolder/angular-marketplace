import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFreightAuditFakes } from '@marketplace/shipping-desk/freight-audit/testing';
import { DisputeASurchargePage } from '../dispute-a-surcharge-page/dispute-a-surcharge-page';

describe(DisputeASurchargePage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Charge' });
    await fillInForm({ 'Invoice number': 'Harbour', Surcharge: 'Fuel' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Argument' });
    await fillInForm({
      'Amount in dispute': 5,
      'Why it is wrong': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open the dispute' }),
    );

    expect(
      await screen.findByText('The carrier has our objection.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/freight-audit/dispute-a-surcharge' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Charge' });
    await fillInForm({ 'Invoice number': 'Harbour', Surcharge: 'Fuel' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Argument' });
    await fillInForm({
      'Amount in dispute': 5,
      'Why it is wrong': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Charge' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Charge' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Charge' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Charge' });
    await fillInForm({ 'Invoice number': 'Harbour', Surcharge: 'Fuel' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Argument' });
    await fillInForm({
      'Amount in dispute': 5,
      'Why it is wrong': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open the dispute' }),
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
        provideFreightAuditFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DisputeASurchargePage);
    return api;
  }
});
