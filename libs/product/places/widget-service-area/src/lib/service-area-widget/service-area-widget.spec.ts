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
import { ServiceAreaWidget } from '../service-area-widget/service-area-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'service-area': ['Northford', 'Eastmere', 'Lower Quay', 'Harlow', 'Orrin'],
  },
});

describe(ServiceAreaWidget, () => {
  it('names them all', async () => {
    mountServiceArea();

    const all = await screen.findByRole('group', { name: 'Where we come to' });
    expect(all.querySelectorAll('ds-chip')).toHaveLength(5);
  });

  it('disappears when there is nothing to show', async () => {
    mountServiceArea({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('Ask whether we come to you');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountServiceArea({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Ask whether we come to you');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountServiceArea({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountServiceArea({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountServiceArea();

    expect((await screen.findAllByText('Northford')).length).toBeGreaterThan(0);
  });

  function mountServiceArea({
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
    TestBed.createComponent(ServiceAreaWidget);
    return repository;
  }
});
