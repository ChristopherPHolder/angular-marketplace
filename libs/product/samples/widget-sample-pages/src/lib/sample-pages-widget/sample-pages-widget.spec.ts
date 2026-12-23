import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SamplesSeed,
  provideSamplesFakes,
} from '@marketplace/product/samples/testing';
import { SamplePagesWidget } from '../sample-pages-widget/sample-pages-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'sample-pages': [
      '/pictures/sample-pages-1.jpg | The cover',
      '/pictures/sample-pages-2.jpg | The contents',
      '/pictures/sample-pages-3.jpg | The first chapter',
    ],
  },
});

describe(SamplePagesWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountSamplePages();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText('The cover')[0]).toBeInstanceOf(HTMLElement);
  });

  it('shows every picture', async () => {
    mountSamplePages();

    expect(
      await screen.findAllByRole('button', { name: /^Show picture/ }),
    ).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountSamplePages({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('There are no sample pages');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSamplePages({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There are no sample pages');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSamplePages({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSamplePages({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['strip', 'mosaic'])('says what matters as “%s”', async (design) => {
    mountSamplePages({ design });

    expect((await screen.findAllByAltText('The cover')).length).toBeGreaterThan(
      0,
    );
  });

  function mountSamplePages({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SamplesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSamplesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SamplePagesWidget);
    return repository;
  }
});
