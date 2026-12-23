import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRetentionFakes } from '@marketplace/recurring/retention/testing';
import { BuildASaveOfferPage } from '../build-a-save-offer-page/build-a-save-offer-page';

describe(BuildASaveOfferPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Name: 'Harbour', Kind: 'Discount' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the offer' }),
    );

    expect(
      await screen.findByText('The offer shows up in matching cases.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/retention/build-a-save-offer' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the offer' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Name: 'Harbour', Kind: 'Discount' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the offer' }),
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
        provideRetentionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BuildASaveOfferPage);
    return api;
  }
});
