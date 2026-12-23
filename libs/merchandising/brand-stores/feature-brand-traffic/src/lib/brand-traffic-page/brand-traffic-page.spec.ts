import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import {
  BrandStoresSeed,
  provideBrandStoresFakes,
} from '@marketplace/merchandising/brand-stores/testing';
import { BrandTrafficPage } from '../brand-traffic-page/brand-traffic-page';

describe(BrandTrafficPage, () => {
  it('shows the newest', async () => {
    openPage({ collections: [collectionMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          collectionTitle(collectionMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ collections: [] });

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
      (await screen.findAllByText(collectionTitle(collectionMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Brand stores/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/merchandising/brand-stores');
  });

  function openPage(seed: BrandStoresSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBrandStoresFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CollectionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BrandTrafficPage);
    return fake;
  }
});
