import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePickupNetworkFakes } from '@marketplace/fulfilment/pickup-network/testing';
import { RegisterAPickupPointPage } from '../register-a-pickup-point-page/register-a-pickup-point-page';

describe(RegisterAPickupPointPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Place' });
    await fillInForm({
      'Name of the business': 'Harbour',
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Space' });
    await fillInForm({ 'Parcels it can hold': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
    );

    expect(
      await screen.findByText('We visit before the first parcel.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'fulfilment/pickup-network/register-a-pickup-point' } },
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
    await screen.findByRole('heading', { name: 'Place' });
    await fillInForm({
      'Name of the business': 'Harbour',
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Space' });
    await fillInForm({ 'Parcels it can hold': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Place' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Place' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Place' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Place' });
    await fillInForm({
      'Name of the business': 'Harbour',
      'Street and number': 'Harbour',
      'Postal code': 'Harbour',
      City: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Space' });
    await fillInForm({ 'Parcels it can hold': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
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
        providePickupNetworkFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RegisterAPickupPointPage);
    return api;
  }
});
