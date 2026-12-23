import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDispatchFakes } from '@marketplace/warehouse/dispatch/testing';
import { HandOverToACarrierPage } from '../hand-over-to-a-carrier-page/hand-over-to-a-carrier-page';

describe(HandOverToACarrierPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Who takes them' });
    await fillInForm({ Carrier: 'Swift Parcel', 'Driver’s name': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What' });
    await fillInForm({
      'Parcels handed over': 5,
      'Signed by the driver': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand them over' }),
    );

    expect(
      await screen.findByText(
        'Handed over. Buyers can follow their parcels now.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'warehouse/dispatch/hand-over-to-a-carrier' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Who takes them' });
    await fillInForm({ Carrier: 'Swift Parcel', 'Driver’s name': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What' });
    await fillInForm({
      'Parcels handed over': 5,
      'Signed by the driver': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Who takes them' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change Who takes them' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'Who takes them' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Who takes them' });
    await fillInForm({ Carrier: 'Swift Parcel', 'Driver’s name': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What' });
    await fillInForm({
      'Parcels handed over': 5,
      'Signed by the driver': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand them over' }),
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
        provideDispatchFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(HandOverToACarrierPage);
    return api;
  }
});
