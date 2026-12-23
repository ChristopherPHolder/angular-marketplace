import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideGuaranteesFakes } from '@marketplace/treasury/guarantees/testing';
import { RequestAGuaranteePage } from '../request-a-guarantee-page/request-a-guarantee-page';

describe(RequestAGuaranteePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Beneficiary: 'Harbour',
      'Amount guaranteed': 100,
      'Expires on': '2026-04-02',
      'What it secures': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask the bank' }),
    );

    expect(await screen.findByText('The request is sent.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/guarantees/request-a-guarantee' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask the bank' }),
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
      Beneficiary: 'Harbour',
      'Amount guaranteed': 100,
      'Expires on': '2026-04-02',
      'What it secures': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask the bank' }),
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
        provideGuaranteesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RequestAGuaranteePage);
    return api;
  }
});
