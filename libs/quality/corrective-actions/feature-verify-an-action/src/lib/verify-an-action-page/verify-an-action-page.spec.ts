import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCorrectiveActionsFakes } from '@marketplace/quality/corrective-actions/testing';
import { VerifyAnActionPage } from '../verify-an-action-page/verify-an-action-page';

describe(VerifyAnActionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Action title': 'Harbour',
      'Did the fault return?': 'No',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Verify' }),
    );

    expect(
      await screen.findByText('The verification is recorded.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/corrective-actions/verify-an-action' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Verify' }),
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
      'Action title': 'Harbour',
      'Did the fault return?': 'No',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Verify' }),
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
        provideCorrectiveActionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(VerifyAnActionPage);
    return api;
  }
});
