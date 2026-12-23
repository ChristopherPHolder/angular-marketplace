import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import {
  AvailabilityCalendarSeed,
  provideAvailabilityCalendarFakes,
} from '@marketplace/rentals/availability-calendar/testing';
import { FreeThisWeekWidget } from '../free-this-week-widget/free-this-week-widget';

describe(FreeThisWeekWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFreeThisWeek({ options: { count: 2 } });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByText(assetMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountFreeThisWeek({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Free this week' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFreeThisWeek({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Everything is booked');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFreeThisWeek({ seed: { assets: [] } });

    const words = await screen.findByText('Everything is booked');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFreeThisWeek({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFreeThisWeek();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFreeThisWeek({
    seed = { assets: assetMother.list(4, { status: 'available' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AvailabilityCalendarSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAvailabilityCalendarFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FreeThisWeekWidget);
    return repository;
  }
});
