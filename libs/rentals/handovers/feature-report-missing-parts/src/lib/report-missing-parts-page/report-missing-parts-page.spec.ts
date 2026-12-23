import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHandoversFakes } from '@marketplace/rentals/handovers/testing';
import { ReportMissingPartsPage } from '../report-missing-parts-page/report-missing-parts-page';

describe(ReportMissingPartsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Rental number for the part': 'Harbour',
      'What is missing?': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
    );

    expect(
      await screen.findByText('Noted. We hold it against the rental.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/handovers/report-missing-parts' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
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
      'Rental number for the part': 'Harbour',
      'What is missing?': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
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
        provideHandoversFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReportMissingPartsPage);
    return api;
  }
});
