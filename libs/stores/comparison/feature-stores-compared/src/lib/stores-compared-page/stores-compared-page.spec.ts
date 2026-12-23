import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  ComparisonSeed,
  provideComparisonFakes,
} from '@marketplace/stores/comparison/testing';
import { StoresComparedPage } from '../stores-compared-page/stores-compared-page';

describe(StoresComparedPage, () => {
  it('shows the newest', async () => {
    openPage({ metrics: [metricMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          metricTitle(metricMother.build({ id: 'demo:3' })),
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
      (await screen.findAllByText(metricTitle(metricMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Compare fairly' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: ComparisonSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideComparisonFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(MetricRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(StoresComparedPage);
    return fake;
  }
});
