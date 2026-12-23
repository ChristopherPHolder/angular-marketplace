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
  DrawingsSeed,
  provideDrawingsFakes,
} from '@marketplace/product/drawings/testing';
import { DimensionsWidget } from '../dimensions-widget/dimensions-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'measured-sizes': ['As it stands | 120 | 90', 'Packed | 60 | 45'],
  },
});

describe(DimensionsWidget, () => {
  it('says how large everything is', async () => {
    mountDimensions();

    expect(
      await screen.findByText('120 × 90 cm', { exact: false }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws everything to the same scale', async () => {
    mountDimensions();
    await screen.findAllByRole('listitem');

    const known = document.querySelector<HTMLElement>('.known');
    const thing = document.querySelector<HTMLElement>('.thing');
    const share =
      Number.parseFloat(thing?.style.blockSize ?? '') /
      Number.parseFloat(known?.style.blockSize ?? '');
    expect(share).toBeCloseTo(90 / 175, 2);
  });

  it('disappears when there is nothing to show', async () => {
    mountDimensions({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('The seller hasn’t measured it');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDimensions({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('The seller hasn’t measured it');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountDimensions({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDimensions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDimensions();

    expect((await screen.findAllByText('As it stands')).length).toBeGreaterThan(
      0,
    );
  });

  function mountDimensions({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DrawingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDrawingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DimensionsWidget);
    return repository;
  }
});
