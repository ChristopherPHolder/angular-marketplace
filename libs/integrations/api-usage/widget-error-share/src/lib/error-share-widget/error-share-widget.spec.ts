import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
} from '@marketplace/entities/api-request/testing';
import {
  ApiUsageSeed,
  provideApiUsageFakes,
} from '@marketplace/integrations/api-usage/testing';
import { ErrorShareWidget } from '../error-share-widget/error-share-widget';

describe(ErrorShareWidget, () => {
  it('names the groups and what they come to', async () => {
    mountErrorShare();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountErrorShare({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountErrorShare({
      seed: { apiRequests: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No calls yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountErrorShare({ seed: { apiRequests: [] } });

    const words = await screen.findByText('No calls yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountErrorShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountErrorShare({
    seed = { apiRequests: apiRequestMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ApiUsageSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApiUsageFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ApiRequestRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ErrorShareWidget);
    return repository;
  }
});
