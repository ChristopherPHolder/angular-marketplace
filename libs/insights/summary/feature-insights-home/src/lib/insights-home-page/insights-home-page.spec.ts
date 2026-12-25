import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { METRIC_KIND } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  SummarySeed,
  provideSummaryFakes,
} from '@marketplace/insights/summary/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { InsightsHomePage } from '../insights-home-page/insights-home-page';

describe(InsightsHomePage, () => {
  it('shows the newest', async () => {
    openPage({ metrics: [metricMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          METRIC_KIND.titleOf(metricMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ metrics: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(METRIC_KIND.titleOf(metricMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  function openPage(seed: SummarySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSummaryFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(MetricRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(InsightsHomePage);
    return fake;
  }
});
