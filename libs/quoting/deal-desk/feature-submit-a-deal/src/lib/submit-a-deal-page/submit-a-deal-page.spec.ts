import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDealDeskFakes } from '@marketplace/quoting/deal-desk/testing';
import { SubmitADealPage } from '../submit-a-deal-page/submit-a-deal-page';

describe(SubmitADealPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Quote number': 'Harbour',
      'What is unusual?': 'Close to the water, if possible',
      'Decision needed by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit' }),
    );

    expect(
      await screen.findByText('The desk will answer within two days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/deal-desk/submit-a-deal' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit' }),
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
      'Quote number': 'Harbour',
      'What is unusual?': 'Close to the water, if possible',
      'Decision needed by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit' }),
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
        provideDealDeskFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SubmitADealPage);
    return api;
  }
});
