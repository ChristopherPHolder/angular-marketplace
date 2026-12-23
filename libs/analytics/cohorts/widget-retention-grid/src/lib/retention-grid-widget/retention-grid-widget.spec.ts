import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CohortsSeed,
  provideCohortsFakes,
} from '@marketplace/analytics/cohorts/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RetentionGridWidget } from '../retention-grid-widget/retention-grid-widget';

const path = 'reports/returning';
const answer = createMetricReport({
  metric: 'returning',
  range: { from: '2026-03-01', to: '2026-03-04' },
  days: [20, 42, null, 22],
  value: 84,
});

describe(RetentionGridWidget, () => {
  it('says which day was the best', async () => {
    mountRetentionGrid();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('42');
    expect(highest.closest('div')?.textContent).toContain('Mar 2, 2026');
  });

  it('leaves out a day nobody counted', async () => {
    mountRetentionGrid();
    const table = within(
      await screen.findByRole('table', { name: 'Came back' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountRetentionGrid();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRetentionGrid({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CohortsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCohortsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(RetentionGridWidget);
    return api;
  }
});
