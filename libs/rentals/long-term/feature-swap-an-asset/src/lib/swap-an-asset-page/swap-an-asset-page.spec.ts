import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideLongTermFakes } from '@marketplace/rentals/long-term/testing';
import { SwapAnAssetPage } from '../swap-an-asset-page/swap-an-asset-page';

describe(SwapAnAssetPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Agreement number': 'Harbour',
      'Asset to return': 'Harbour',
      'Replacement wanted': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the swap' }),
    );

    expect(
      await screen.findByText('We arrange the exchange and tell you the day.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/long-term/swap-an-asset' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the swap' }),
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
      'Agreement number': 'Harbour',
      'Asset to return': 'Harbour',
      'Replacement wanted': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request the swap' }),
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
        provideLongTermFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SwapAnAssetPage);
    return api;
  }
});
