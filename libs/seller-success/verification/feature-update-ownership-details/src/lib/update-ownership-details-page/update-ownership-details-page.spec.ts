import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideVerificationFakes } from '@marketplace/seller-success/verification/testing';
import { UpdateOwnershipDetailsPage } from '../update-ownership-details-page/update-ownership-details-page';

describe(UpdateOwnershipDetailsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Full name': 'Harbour',
      'Date of birth': '2026-04-02',
      'Share in percent': 5,
      'Country of residence': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the details' }),
    );

    expect(
      await screen.findByText('Received. Payouts continue after the check.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'seller-success/verification/update-ownership-details' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the details' }),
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
      'Full name': 'Harbour',
      'Date of birth': '2026-04-02',
      'Share in percent': 5,
      'Country of residence': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the details' }),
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
        provideVerificationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(UpdateOwnershipDetailsPage);
    return api;
  }
});
