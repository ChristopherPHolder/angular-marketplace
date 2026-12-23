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
  SamplesSeed,
  provideSamplesFakes,
} from '@marketplace/product/samples/testing';
import { ListeningSamplesWidget } from '../listening-samples-widget/listening-samples-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'listening-samples': [
      'Clean tone | /samples/clean.mp3 | 0:30',
      'With the pedal | /samples/pedal.mp3 | 0:45',
      'Full volume | /samples/loud.mp3 | 0:20',
    ],
  },
});

describe(ListeningSamplesWidget, () => {
  it('has something to play, with its name below it', async () => {
    mountListeningSamples();

    const figures = await screen.findAllByRole('figure');
    expect(figures).toHaveLength(3);
    expect(figures[0].textContent).toContain('Clean tone');
    expect(figures[0].querySelector('audio')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountListeningSamples({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('There is nothing to listen to');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountListeningSamples({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is nothing to listen to');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountListeningSamples({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountListeningSamples({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountListeningSamples();

    expect((await screen.findAllByText('Clean tone')).length).toBeGreaterThan(
      0,
    );
  });

  function mountListeningSamples({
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
    TestBed.createComponent(ListeningSamplesWidget);
    return repository;
  }
});
