import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BrandRegistrySeed,
  provideBrandRegistryFakes,
} from '@marketplace/catalog-ops/brand-registry/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { BrandUsagePage } from '../brand-usage-page/brand-usage-page';

describe(BrandUsagePage, () => {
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
      (
        await screen.findByRole('link', { name: /Registered brands/ })
      ).getAttribute('href'),
    ).toBe('/wheels/catalog-ops/brand-registry');
  });

  function openPage(seed: BrandRegistrySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBrandRegistryFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ItemRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BrandUsagePage);
    return fake;
  }
});
