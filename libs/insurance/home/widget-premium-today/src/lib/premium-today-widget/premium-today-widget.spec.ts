import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/insurance/home/testing';
import { PremiumTodayWidget } from '../premium-today-widget/premium-today-widget';

describe(PremiumTodayWidget, () => {
  it('names the groups and what they come to', async () => {
    mountPremiumToday();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountPremiumToday({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountPremiumToday({ seed: { covers: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No premiums yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPremiumToday({ seed: { covers: [] } });

    const words = await screen.findByText('No premiums yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPremiumToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPremiumToday({
    seed = { covers: coverMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CoverRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PremiumTodayWidget);
    return repository;
  }
});
