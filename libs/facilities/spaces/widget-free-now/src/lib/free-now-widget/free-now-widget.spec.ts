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
  SpacesSeed,
  provideSpacesFakes,
} from '@marketplace/facilities/spaces/testing';
import { FreeNowWidget } from '../free-now-widget/free-now-widget';

describe(FreeNowWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFreeNow({ options: { count: 2 } });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByText(assetMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountFreeNow({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Free now' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFreeNow({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every space is taken');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFreeNow({ seed: { assets: [] } });

    const words = await screen.findByText('Every space is taken');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFreeNow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFreeNow();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFreeNow({
    seed = { assets: assetMother.list(4, { status: 'available' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SpacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FreeNowWidget);
    return repository;
  }
});
