import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideLateReturnsFakes } from '@marketplace/rentals/late-returns/testing';
import { WaiveALateFeePage } from '../waive-a-late-fee-page/waive-a-late-fee-page';

describe(WaiveALateFeePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Late rental number': 'Harbour',
      'Why no fee?': 'Our mistake',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Waive the fee' }),
    );

    expect(await screen.findByText('The fee is dropped.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/late-returns/waive-a-late-fee' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Waive the fee' }),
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
      'Late rental number': 'Harbour',
      'Why no fee?': 'Our mistake',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Waive the fee' }),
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
        provideLateReturnsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(WaiveALateFeePage);
    return api;
  }
});
