import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import {
  BrandStoresSeed,
  provideBrandStoresFakes,
} from '@marketplace/merchandising/brand-stores/testing';
import { BrandVisitsWidget } from '../brand-visits-widget/brand-visits-widget';

const collectionsInTest = [
  collectionMother.build({ id: 'demo:1', name: 'Nordholm', followers: 940 }),
  collectionMother.build({ id: 'demo:2', name: 'Atelier Sud', followers: 610 }),
  collectionMother.build({
    id: 'demo:3',
    name: 'Kettle and Co',
    followers: 280,
  }),
];

describe(BrandVisitsWidget, () => {
  it('starts with the largest', async () => {
    mountBrandVisits();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Nordholm');
  });

  it('disappears when there is nothing to show', async () => {
    mountBrandVisits({
      seed: { collections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No brand pages yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBrandVisits({ seed: { collections: [] } });

    const words = await screen.findByText('No brand pages yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBrandVisits({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBrandVisits({
    seed = { collections: collectionsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BrandStoresSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBrandStoresFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CollectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BrandVisitsWidget);
    return repository;
  }
});
