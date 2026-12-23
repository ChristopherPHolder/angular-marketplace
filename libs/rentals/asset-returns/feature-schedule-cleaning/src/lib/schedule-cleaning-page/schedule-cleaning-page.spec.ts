import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAssetReturnsFakes } from '@marketplace/rentals/asset-returns/testing';
import { ScheduleCleaningPage } from '../schedule-cleaning-page/schedule-cleaning-page';

describe(ScheduleCleaningPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Asset to clean': 'Harbour',
      'Needed by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book the cleaning' }),
    );

    expect(
      await screen.findByText('The cleaning is on the list.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/asset-returns/schedule-cleaning' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Book the cleaning' }),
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
      'Asset to clean': 'Harbour',
      'Needed by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book the cleaning' }),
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
        provideAssetReturnsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ScheduleCleaningPage);
    return api;
  }
});
