import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RequestLogSeed,
  provideRequestLogFakes,
} from '@marketplace/developers/request-log/testing';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import { ErrorRateWidget } from '../error-rate-widget/error-rate-widget';

describe(ErrorRateWidget, () => {
  it('shows no more than the market wants', async () => {
    mountErrorRate({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(apiRequestMother.list(4).map((one) => one.path))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountErrorRate({ label: 'In a tab' });

    await screen.findAllByText(apiRequestMother.list(1)[0].path);
    expect(
      screen.queryByRole('heading', { name: 'Slowest requests' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountErrorRate({
      seed: { apiRequests: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No requests yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountErrorRate({ seed: { apiRequests: [] } });

    const words = await screen.findByText('No requests yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountErrorRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountErrorRate();

    expect(
      (await screen.findAllByText(apiRequestMother.list(1)[0].path)).length,
    ).toBeGreaterThan(0);
  });

  function mountErrorRate({
    seed = { apiRequests: apiRequestMother.list(4, { milliseconds: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RequestLogSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRequestLogFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ApiRequestRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ErrorRateWidget);
    return repository;
  }
});
