import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  ListingQualitySeed,
  provideListingQualityFakes,
} from '@marketplace/seller-success/listing-quality/testing';
import { QualityScorePage } from '../quality-score-page/quality-score-page';

describe(QualityScorePage, () => {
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

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Listings to improve/ })
      ).getAttribute('href'),
    ).toBe('/wheels/seller-success/listing-quality');
  });

  function openPage(seed: ListingQualitySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideListingQualityFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(MetricRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(QualityScorePage);
    return fake;
  }
});
