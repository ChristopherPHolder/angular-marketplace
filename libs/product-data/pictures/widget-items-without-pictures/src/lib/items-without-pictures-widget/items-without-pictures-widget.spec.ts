import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  PicturesSeed,
  providePicturesFakes,
} from '@marketplace/product-data/pictures/testing';
import { ItemsWithoutPicturesWidget } from '../items-without-pictures-widget/items-without-pictures-widget';

describe(ItemsWithoutPicturesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountItemsWithoutPictures({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(itemMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountItemsWithoutPictures({ label: 'In a tab' });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Items without pictures' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountItemsWithoutPictures({
      seed: { items: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no items yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountItemsWithoutPictures({ seed: { items: [] } });

    const words = await screen.findByText('There are no items yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountItemsWithoutPictures({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['cards', 'compact-rows'])(
    'says what matters as “%s”',
    async (design) => {
      mountItemsWithoutPictures({ design });

      expect(
        (await screen.findAllByText(itemMother.list(1)[0].name)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountItemsWithoutPictures({
    seed = { items: itemMother.list(4, { updatedAt: '2026-03-02T10:00:00Z' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PicturesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePicturesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ItemsWithoutPicturesWidget);
    return repository;
  }
});
