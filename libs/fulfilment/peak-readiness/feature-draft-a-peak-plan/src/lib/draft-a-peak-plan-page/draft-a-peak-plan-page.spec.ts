import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePeakReadinessFakes } from '@marketplace/fulfilment/peak-readiness/testing';
import { DraftAPeakPlanPage } from '../draft-a-peak-plan-page/draft-a-peak-plan-page';

describe(DraftAPeakPlanPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Peak' });
    await fillInForm({
      'Name of the peak': 'Harbour',
      Starts: '2026-04-02',
      Ends: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Volume' });
    await fillInForm({ 'Orders expected per day': 10 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the draft' }),
    );

    expect(
      await screen.findByText('The plan is ready to be worked on.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'fulfilment/peak-readiness/draft-a-peak-plan' } },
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
    await screen.findByRole('heading', { name: 'Peak' });
    await fillInForm({
      'Name of the peak': 'Harbour',
      Starts: '2026-04-02',
      Ends: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Volume' });
    await fillInForm({ 'Orders expected per day': 10 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Peak' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Peak' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Peak' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Peak' });
    await fillInForm({
      'Name of the peak': 'Harbour',
      Starts: '2026-04-02',
      Ends: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Volume' });
    await fillInForm({ 'Orders expected per day': 10 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the draft' }),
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
        providePeakReadinessFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DraftAPeakPlanPage);
    return api;
  }
});
