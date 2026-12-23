import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideApplicationsFakes } from '@marketplace/wholesale/applications/testing';
import { AskForMoreProofPage } from '../ask-for-more-proof-page/ask-for-more-proof-page';

describe(AskForMoreProofPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Request' });
    await fillInForm({
      'Application number': 'Harbour',
      'What we need': ['Trade register extract'],
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Message' });
    await fillInForm({ 'Explain why': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the request' }),
    );

    expect(
      await screen.findByText(
        'The applicant has been asked. The application waits for them.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'wholesale/applications/ask-for-more-proof' } },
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
    await screen.findByRole('heading', { name: 'Request' });
    await fillInForm({
      'Application number': 'Harbour',
      'What we need': ['Trade register extract'],
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Message' });
    await fillInForm({ 'Explain why': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Request' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Request' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Request' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Request' });
    await fillInForm({
      'Application number': 'Harbour',
      'What we need': ['Trade register extract'],
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Message' });
    await fillInForm({ 'Explain why': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the request' }),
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
        provideApplicationsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AskForMoreProofPage);
    return api;
  }
});
