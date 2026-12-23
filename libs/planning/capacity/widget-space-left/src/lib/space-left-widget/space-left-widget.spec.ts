import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  CapacitySeed,
  provideCapacityFakes,
} from '@marketplace/planning/capacity/testing';
import { SpaceLeftWidget } from '../space-left-widget/space-left-widget';

describe(SpaceLeftWidget, () => {
  it('names the groups and what they come to', async () => {
    mountSpaceLeft();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountSpaceLeft({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountSpaceLeft({ seed: { stores: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no stores');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSpaceLeft({ seed: { stores: [] } });

    const words = await screen.findByText('There are no stores');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSpaceLeft({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSpaceLeft({
    seed = { stores: storeMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CapacitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCapacityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SpaceLeftWidget);
    return repository;
  }
});
