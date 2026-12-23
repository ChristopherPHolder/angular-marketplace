import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSeparationOfDutiesFakes } from '@marketplace/identity/separation-of-duties/testing';
import { GrantAnExceptionPage } from '../grant-an-exception-page/grant-an-exception-page';

describe(GrantAnExceptionPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Exception' });
    await fillInForm({
      'Account e-mail': 'ada@harbour.example',
      'Rule name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Safeguard' });
    await fillInForm({
      'Extra control in place': 'Close to the water, if possible',
      'Ends on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
    );

    expect(
      await screen.findByText('The exception is logged with its end date.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'identity/separation-of-duties/grant-an-exception' } },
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
    await screen.findByRole('heading', { name: 'Exception' });
    await fillInForm({
      'Account e-mail': 'ada@harbour.example',
      'Rule name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Safeguard' });
    await fillInForm({
      'Extra control in place': 'Close to the water, if possible',
      'Ends on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Exception' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Exception' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Exception' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Exception' });
    await fillInForm({
      'Account e-mail': 'ada@harbour.example',
      'Rule name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Safeguard' });
    await fillInForm({
      'Extra control in place': 'Close to the water, if possible',
      'Ends on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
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
        provideSeparationOfDutiesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GrantAnExceptionPage);
    return api;
  }
});
