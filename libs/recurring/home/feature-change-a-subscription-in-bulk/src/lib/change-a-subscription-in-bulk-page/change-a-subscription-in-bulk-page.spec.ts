import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/recurring/home/testing';
import { ChangeASubscriptionInBulkPage } from '../change-a-subscription-in-bulk-page/change-a-subscription-in-bulk-page';

describe(ChangeASubscriptionInBulkPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Which plan?': 'Harbour',
      'What changes?': 'Plan',
      'New value': 'Harbour',
      'Effective from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply the change' }),
    );

    expect(
      await screen.findByText('The changes are being applied.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/home/change-a-subscription-in-bulk' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply the change' }),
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
      'Which plan?': 'Harbour',
      'What changes?': 'Plan',
      'New value': 'Harbour',
      'Effective from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply the change' }),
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
    TestBed.createComponent(ChangeASubscriptionInBulkPage);
    return api;
  }
});
