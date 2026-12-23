import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideABTestsFakes } from '@marketplace/personalization/a-b-tests/testing';
import { StopATestEarlyPage } from '../stop-a-test-early-page/stop-a-test-early-page';

describe(StopATestEarlyPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Test name': 'Harbour',
      Keep: 'The original',
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Stop it' }),
    );

    expect(
      await screen.findByText(
        'The test is stopped and everybody sees the chosen version.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'personalization/a-b-tests/stop-a-test-early' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Stop it' }),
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
      'Test name': 'Harbour',
      Keep: 'The original',
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Stop it' }),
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
        provideABTestsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(StopATestEarlyPage);
    return api;
  }
});
