import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideReviewIntegrityFakes } from '@marketplace/trust-safety/review-integrity/testing';
import { ExplainARemovalPage } from '../explain-a-removal-page/explain-a-removal-page';

describe(ExplainARemovalPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'To whom' });
    await fillInForm({
      'Review reference': 'Harbour',
      'Author e-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Explanation' });
    await fillInForm({ 'In plain words': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the explanation' }),
    );

    expect(
      await screen.findByText(
        'The author has the explanation and a way to object.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'trust-safety/review-integrity/explain-a-removal' } },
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
    await screen.findByRole('heading', { name: 'To whom' });
    await fillInForm({
      'Review reference': 'Harbour',
      'Author e-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Explanation' });
    await fillInForm({ 'In plain words': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change To whom' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change To whom' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'To whom' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'To whom' });
    await fillInForm({
      'Review reference': 'Harbour',
      'Author e-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Explanation' });
    await fillInForm({ 'In plain words': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the explanation' }),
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
        provideReviewIntegrityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ExplainARemovalPage);
    return api;
  }
});
