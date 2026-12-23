import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideTransparencyFakes } from '@marketplace/trust-safety/transparency/testing';
import { RespondToAnAuthorityPage } from '../respond-to-an-authority-page/respond-to-an-authority-page';

describe(RespondToAnAuthorityPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Order' });
    await fillInForm({
      Authority: 'Harbour',
      'Their reference': 'Harbour',
      'Kind of order': 'Remove content',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Response' });
    await fillInForm({
      'What we did': 'Close to the water, if possible',
      'Sent on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the response' }),
    );

    expect(
      await screen.findByText('The response is sent and logged.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'trust-safety/transparency/respond-to-an-authority' } },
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
    await screen.findByRole('heading', { name: 'Order' });
    await fillInForm({
      Authority: 'Harbour',
      'Their reference': 'Harbour',
      'Kind of order': 'Remove content',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Response' });
    await fillInForm({
      'What we did': 'Close to the water, if possible',
      'Sent on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Order' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Order' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Order' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Order' });
    await fillInForm({
      Authority: 'Harbour',
      'Their reference': 'Harbour',
      'Kind of order': 'Remove content',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Response' });
    await fillInForm({
      'What we did': 'Close to the water, if possible',
      'Sent on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the response' }),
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
        provideTransparencyFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RespondToAnAuthorityPage);
    return api;
  }
});
