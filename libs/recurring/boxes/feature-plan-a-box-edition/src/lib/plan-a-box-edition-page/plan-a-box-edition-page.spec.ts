import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBoxesFakes } from '@marketplace/recurring/boxes/testing';
import { PlanABoxEditionPage } from '../plan-a-box-edition-page/plan-a-box-edition-page';

describe(PlanABoxEditionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Theme: 'Harbour',
      'Ships on': '2026-04-02',
      'Product numbers, one per line': 'Close to the water, if possible',
      'Number of boxes': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan it' }),
    );

    expect(
      await screen.findByText('The edition is planned. Stock is reserved.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/boxes/plan-a-box-edition' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan it' }),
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
      Theme: 'Harbour',
      'Ships on': '2026-04-02',
      'Product numbers, one per line': 'Close to the water, if possible',
      'Number of boxes': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan it' }),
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
        provideBoxesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanABoxEditionPage);
    return api;
  }
});
