import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideMetricDefinitionsFakes } from '@marketplace/reporting/metric-definitions/testing';
import { ProposeAChangeToAFigurePage } from '../propose-a-change-to-a-figure-page/propose-a-change-to-a-figure-page';

describe(ProposeAChangeToAFigurePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Figure name': 'Harbour',
      'New definition': 'Close to the water, if possible',
      'From which date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Propose it' }),
    );

    expect(
      await screen.findByText('The owner has your proposal.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'reporting/metric-definitions/propose-a-change-to-a-figure',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Propose it' }),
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
      'Figure name': 'Harbour',
      'New definition': 'Close to the water, if possible',
      'From which date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Propose it' }),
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
        provideMetricDefinitionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ProposeAChangeToAFigurePage);
    return api;
  }
});
