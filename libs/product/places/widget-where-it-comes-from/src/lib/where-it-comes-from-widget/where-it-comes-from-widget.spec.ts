import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/product/places/testing';
import { WhereItComesFromWidget } from '../where-it-comes-from-widget/where-it-comes-from-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    origin: [
      'Material | Eastern forests | Oak from managed woodland',
      'Workshop | Northford | Cut and joined by hand',
      'Finish | Lower Quay | Oiled and checked',
    ],
  },
});

describe(WhereItComesFromWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountWhereItComesFrom();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountWhereItComesFrom({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'Nothing is known about where it comes from',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWhereItComesFrom({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Nothing is known about where it comes from',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountWhereItComesFrom({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWhereItComesFrom({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWhereItComesFrom();

    expect((await screen.findAllByText('Material')).length).toBeGreaterThan(0);
  });

  function mountWhereItComesFrom({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePlacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WhereItComesFromWidget);
    return repository;
  }
});
