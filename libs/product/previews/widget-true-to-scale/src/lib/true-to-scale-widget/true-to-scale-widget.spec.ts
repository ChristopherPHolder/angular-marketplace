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
  PreviewsSeed,
  providePreviewsFakes,
} from '@marketplace/product/previews/testing';
import { TrueToScaleWidget } from '../true-to-scale-widget/true-to-scale-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'true-sizes': ['This one | 80 | 110', 'The next size up | 100 | 130'],
  },
});

describe(TrueToScaleWidget, () => {
  it('says how large everything is', async () => {
    mountTrueToScale();

    expect(
      await screen.findByText('80 × 110 cm', { exact: false }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws everything to the same scale', async () => {
    mountTrueToScale();
    await screen.findAllByRole('listitem');

    const known = document.querySelector<HTMLElement>('.known');
    const thing = document.querySelector<HTMLElement>('.thing');
    const share =
      Number.parseFloat(thing?.style.blockSize ?? '') /
      Number.parseFloat(known?.style.blockSize ?? '');
    expect(share).toBeCloseTo(110 / 90, 2);
  });

  it('disappears when there is nothing to show', async () => {
    mountTrueToScale({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('Nobody has measured it yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTrueToScale({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nobody has measured it yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountTrueToScale({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTrueToScale({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTrueToScale();

    expect((await screen.findAllByText('This one')).length).toBeGreaterThan(0);
  });

  function mountTrueToScale({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PreviewsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePreviewsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TrueToScaleWidget);
    return repository;
  }
});
