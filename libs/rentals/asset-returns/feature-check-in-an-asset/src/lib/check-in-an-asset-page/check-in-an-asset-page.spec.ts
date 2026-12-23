import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAssetReturnsFakes } from '@marketplace/rentals/asset-returns/testing';
import { CheckInAnAssetPage } from '../check-in-an-asset-page/check-in-an-asset-page';

describe(CheckInAnAssetPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Rental being closed': 'Harbour', State: 'Fine' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it in' }),
    );

    expect(await screen.findByText('It is back in.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/asset-returns/check-in-an-asset' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it in' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Rental being closed': 'Harbour', State: 'Fine' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it in' }),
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
        provideAssetReturnsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CheckInAnAssetPage);
    return api;
  }
});
