import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHomeFakes } from '@marketplace/commissions/home/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CorrectCommissionsInBulkPage } from '../correct-commissions-in-bulk-page/correct-commissions-in-bulk-page';

describe(CorrectCommissionsInBulkPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Range' });
    await fillInForm({
      'Sold from': '2026-04-02',
      'Sold until': '2026-04-02',
      'Category concerned': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Correction' });
    await fillInForm({
      'Right rate in percent': 5,
      'Explain the mistake': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Correct them' }),
    );

    expect(
      await screen.findByText(
        'The corrections are queued. You get a summary when they are booked.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'commissions/home/correct-commissions-in-bulk' } },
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
    await screen.findByRole('heading', { name: 'Range' });
    await fillInForm({
      'Sold from': '2026-04-02',
      'Sold until': '2026-04-02',
      'Category concerned': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Correction' });
    await fillInForm({
      'Right rate in percent': 5,
      'Explain the mistake': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Range' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Range' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Range' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Range' });
    await fillInForm({
      'Sold from': '2026-04-02',
      'Sold until': '2026-04-02',
      'Category concerned': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Correction' });
    await fillInForm({
      'Right rate in percent': 5,
      'Explain the mistake': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Correct them' }),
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
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CorrectCommissionsInBulkPage);
    return api;
  }
});
