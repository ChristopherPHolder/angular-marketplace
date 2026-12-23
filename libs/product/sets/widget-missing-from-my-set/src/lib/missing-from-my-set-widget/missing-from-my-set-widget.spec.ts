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
import { SetsSeed, provideSetsFakes } from '@marketplace/product/sets/testing';
import { MissingFromMySetWidget } from '../missing-from-my-set-widget/missing-from-my-set-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'set-parts': [
      'Base station | Part 1 of 4',
      'Two sensors | Part 2 of 4',
      'Remote control | Part 3 of 4',
      'Wall mount | Part 4 of 4',
    ],
  },
});

describe(MissingFromMySetWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountMissingFromMySet();
    await screen.findByText('0 of 4');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Base station' }),
    );

    expect(await screen.findByText('1 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountMissingFromMySet({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('It is not part of a set');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMissingFromMySet({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It is not part of a set');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMissingFromMySet({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMissingFromMySet({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMissingFromMySet();

    expect((await screen.findAllByText('Base station')).length).toBeGreaterThan(
      0,
    );
  });

  function mountMissingFromMySet({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MissingFromMySetWidget);
    return repository;
  }
});
