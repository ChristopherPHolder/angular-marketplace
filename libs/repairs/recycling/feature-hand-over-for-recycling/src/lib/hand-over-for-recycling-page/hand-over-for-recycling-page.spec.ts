import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRecyclingFakes } from '@marketplace/repairs/recycling/testing';
import { HandOverForRecyclingPage } from '../hand-over-for-recycling-page/hand-over-for-recycling-page';

describe(HandOverForRecyclingPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Load' });
    await fillInForm({
      'What is it?': 'Electronics',
      'Weight in kilograms': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Receiver' });
    await fillInForm({
      Company: 'Harbour',
      Day: '2026-04-02',
      'They signed for it': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand it over' }),
    );

    expect(
      await screen.findByText('Recorded. Keep the slip they give you.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'repairs/recycling/hand-over-for-recycling' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Load' });
    await fillInForm({
      'What is it?': 'Electronics',
      'Weight in kilograms': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Receiver' });
    await fillInForm({
      Company: 'Harbour',
      Day: '2026-04-02',
      'They signed for it': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Load' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Load' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Load' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Load' });
    await fillInForm({
      'What is it?': 'Electronics',
      'Weight in kilograms': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Receiver' });
    await fillInForm({
      Company: 'Harbour',
      Day: '2026-04-02',
      'They signed for it': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand it over' }),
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
        provideRecyclingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(HandOverForRecyclingPage);
    return api;
  }
});
