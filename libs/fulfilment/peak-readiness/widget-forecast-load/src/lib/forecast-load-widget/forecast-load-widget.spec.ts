import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  PeakReadinessSeed,
  providePeakReadinessFakes,
} from '@marketplace/fulfilment/peak-readiness/testing';
import { ForecastLoadWidget } from '../forecast-load-widget/forecast-load-widget';

const plansInTest = [
  planMother.build({ id: 'demo:1', name: 'Week 48', subscribers: 820 }),
  planMother.build({ id: 'demo:2', name: 'Week 49', subscribers: 1340 }),
  planMother.build({ id: 'demo:3', name: 'Week 50', subscribers: 1760 }),
];

describe(ForecastLoadWidget, () => {
  it('says which was the highest', async () => {
    mountForecastLoad();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Week 50');
  });

  it('has every number in its table', async () => {
    mountForecastLoad();
    const table = within(await screen.findByRole('table', { name: 'Orders' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountForecastLoad({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No plans yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountForecastLoad({ seed: { plans: [] } });

    const words = await screen.findByText('No plans yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountForecastLoad({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountForecastLoad({
    seed = { plans: plansInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PeakReadinessSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePeakReadinessFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ForecastLoadWidget);
    return repository;
  }
});
