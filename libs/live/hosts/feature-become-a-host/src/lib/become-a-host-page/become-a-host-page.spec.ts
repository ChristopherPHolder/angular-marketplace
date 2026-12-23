import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHostsFakes } from '@marketplace/live/hosts/testing';
import { BecomeAHostPage } from '../become-a-host-page/become-a-host-page';

describe(BecomeAHostPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your show' });
    await fillInForm({
      'What would you sell?': 'Close to the water, if possible',
      'How often could you go live?': 'Weekly',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'Apply' }));

    expect(
      await screen.findByText(
        'We have your application. We answer within a week.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'live/hosts/become-a-host', about: 'demo:4' } },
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
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your show' });
    await fillInForm({
      'What would you sell?': 'Close to the water, if possible',
      'How often could you go live?': 'Weekly',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change You' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change You' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'You' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your show' });
    await fillInForm({
      'What would you sell?': 'Close to the water, if possible',
      'How often could you go live?': 'Weekly',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'Apply' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHostsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BecomeAHostPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
