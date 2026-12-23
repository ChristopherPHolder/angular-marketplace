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
  KeysAndBadgesSeed,
  provideKeysAndBadgesFakes,
} from '@marketplace/facilities/keys-and-badges/testing';
import { UnreturnedWidget } from '../unreturned-widget/unreturned-widget';

describe(UnreturnedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnreturned({ options: { count: 2 } });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByText(assetMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnreturned({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Not yet returned' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnreturned({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every key is back');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnreturned({ seed: { assets: [] } });

    const words = await screen.findByText('Every key is back');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnreturned({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnreturned();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnreturned({
    seed = { assets: assetMother.list(4, { status: 'out' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: KeysAndBadgesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideKeysAndBadgesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnreturnedWidget);
    return repository;
  }
});
