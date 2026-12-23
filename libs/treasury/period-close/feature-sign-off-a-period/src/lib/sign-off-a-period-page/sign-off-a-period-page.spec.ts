import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePeriodCloseFakes } from '@marketplace/treasury/period-close/testing';
import { SignOffAPeriodPage } from '../sign-off-a-period-page/sign-off-a-period-page';

describe(SignOffAPeriodPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Period ending on': '2026-04-02',
      'All accounts are reconciled': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign off' }),
    );

    expect(await screen.findByText('The period is closed.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/period-close/sign-off-a-period' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign off' }),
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
      'Period ending on': '2026-04-02',
      'All accounts are reconciled': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign off' }),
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
        providePeriodCloseFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SignOffAPeriodPage);
    return api;
  }
});
