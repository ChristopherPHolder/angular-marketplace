import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSpendAnalysisFakes } from '@marketplace/sourcing/spend-analysis/testing';
import { ClassifySpendPage } from '../classify-spend-page/classify-spend-page';

describe(ClassifySpendPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Supplier or line text': 'Harbour',
      Category: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the class' }),
    );

    expect(
      await screen.findByText('Saved. Similar lines follow it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/spend-analysis/classify-spend' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the class' }),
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
      'Supplier or line text': 'Harbour',
      Category: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the class' }),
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
        provideSpendAnalysisFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ClassifySpendPage);
    return api;
  }
});
