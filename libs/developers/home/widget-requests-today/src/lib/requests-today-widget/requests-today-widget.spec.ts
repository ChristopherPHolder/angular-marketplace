import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/developers/home/testing';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import { RequestsTodayWidget } from '../requests-today-widget/requests-today-widget';

describe(RequestsTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRequestsToday({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(apiRequestMother.list(4).map((one) => one.path))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRequestsToday({ label: 'In a tab' });

    await screen.findAllByText(apiRequestMother.list(1)[0].path);
    expect(
      screen.queryByRole('heading', { name: 'Latest requests' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRequestsToday({
      seed: { apiRequests: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No requests yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRequestsToday({ seed: { apiRequests: [] } });

    const words = await screen.findByText('No requests yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRequestsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRequestsToday();

    expect(
      (await screen.findAllByText(apiRequestMother.list(1)[0].path)).length,
    ).toBeGreaterThan(0);
  });

  function mountRequestsToday({
    seed = {
      apiRequests: apiRequestMother.list(4, { at: '2026-03-02T10:00:00Z' }),
    },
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
      ],
    });
    const repository = TestBed.inject(ApiRequestRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RequestsTodayWidget);
    return repository;
  }
});
