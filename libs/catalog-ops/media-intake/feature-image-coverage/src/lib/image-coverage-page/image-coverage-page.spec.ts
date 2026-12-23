import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MediaIntakeSeed,
  provideMediaIntakeFakes,
} from '@marketplace/catalog-ops/media-intake/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Image } from '@marketplace/design-system/image';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { ImageCoveragePage } from '../image-coverage-page/image-coverage-page';

describe(ImageCoveragePage, () => {
  it('shows the newest', async () => {
    openPage({ items: [itemMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          itemTitle(itemMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ items: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(itemTitle(itemMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Image batches/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/catalog-ops/media-intake');
  });

  function openPage(seed: MediaIntakeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMediaIntakeFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ItemRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ImageCoveragePage);
    return fake;
  }
});
