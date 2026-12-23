import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoragePlaceRepositoryFake,
  storagePlaceMother,
} from '@marketplace/entities/storage-place/testing';
import {
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/warehouse/places/testing';
import { FreeSpaceWidget } from '../free-space-widget/free-space-widget';

const place = storagePlaceMother.build({
  id: 'demo:1',
  code: 'A-01-1',
  capacity: 100,
  used: 10,
});

describe(FreeSpaceWidget, () => {
  it('weighs all parts the same', async () => {
    mountFreeSpace();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('90');
  });

  it('disappears when there is nothing to show', async () => {
    mountFreeSpace({
      seed: { storagePlaces: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No storage places are set up yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFreeSpace({ seed: { storagePlaces: [] } });

    const words = await screen.findByText('No storage places are set up yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFreeSpace({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFreeSpace();

    expect(
      (await screen.findAllByText('There is plenty of room')).length,
    ).toBeGreaterThan(0);
  });

  function mountFreeSpace({
    seed = { storagePlaces: [place] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePlacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(StoragePlaceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FreeSpaceWidget);
    return repository;
  }
});
