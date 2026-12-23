import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBoxesFakes } from '@marketplace/recurring/boxes/testing';
import { ChooseBoxContentsPage } from '../choose-box-contents-page/choose-box-contents-page';

describe(ChooseBoxContentsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Subscription reference': 'Harbour',
      'Item to leave out': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save my choice' }),
    );

    expect(await screen.findByText('Saved for the next box.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/boxes/choose-box-contents' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save my choice' }),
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
      'Subscription reference': 'Harbour',
      'Item to leave out': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save my choice' }),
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
        provideBoxesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ChooseBoxContentsPage);
    return api;
  }
});
