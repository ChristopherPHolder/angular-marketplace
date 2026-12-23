import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { assetTitle } from '@marketplace/entities/asset/model';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import {
  RatePlansSeed,
  provideRatePlansFakes,
} from '@marketplace/rentals/rate-plans/testing';
import { AverageDayRateWidget } from '../average-day-rate-widget/average-day-rate-widget';

const asset = assetMother.build({ id: 'demo:1' });

describe(AverageDayRateWidget, () => {
  it('leads to all about it', async () => {
    mountAverageDayRate();

    const link = await screen.findByRole('link', {
      name: 'Open a day rate to look at',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rentals/rate-plans');
  });

  it('disappears when there is nothing to show', async () => {
    mountAverageDayRate({
      seed: { assets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no assets yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAverageDayRate({ seed: { assets: [] } });

    const words = await screen.findByText('There are no assets yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAverageDayRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAverageDayRate();

    expect(
      (await screen.findAllByText(assetTitle(asset))).length,
    ).toBeGreaterThan(0);
  });

  function mountAverageDayRate({
    seed = { assets: [asset] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RatePlansSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRatePlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AverageDayRateWidget);
    return repository;
  }
});
