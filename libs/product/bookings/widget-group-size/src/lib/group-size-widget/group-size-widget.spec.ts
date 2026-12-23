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
  BookingsSeed,
  provideBookingsFakes,
} from '@marketplace/product/bookings/testing';
import { GroupSizeWidget } from '../group-size-widget/group-size-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'group-sizes': [
      'Just you | The price of one place',
      'Two to four | Together at one table',
      'Five or more | A room of your own, ten percent less',
    ],
  },
});

describe(GroupSizeWidget, () => {
  it('marks the one somebody picks', async () => {
    mountGroupSize({ design: 'tiles' });
    const other = await screen.findByRole('button', { name: /^Two to four/ });
    expect(other.getAttribute('aria-pressed')).toBe('false');

    await userEvent.click(other);

    await expect.poll(() => other.getAttribute('aria-pressed')).toBe('true');
  });

  it('says about each what there is to say', async () => {
    mountGroupSize({ design: 'list' });

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Two to four/ }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('radio')
          .map(
            (one) =>
              one.getAttribute('aria-checked') ??
              String((one as HTMLInputElement).checked),
          )
          .filter((is) => is === 'true'),
      )
      .toHaveLength(1);
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('goes on with the choice', async () => {
    mountGroupSize({ design: 'tiles' });

    await userEvent.click(
      await screen.findByRole('button', { name: /^Two to four/ }),
    );

    const next = screen.getByRole('link', { name: 'Reserve for them' });
    await expect
      .poll(() =>
        new URL(
          next.getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('choice'),
      )
      .toBe('Two to four');
  });

  it('disappears when there is nothing to show', async () => {
    mountGroupSize({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('Everybody books for themselves');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGroupSize({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Everybody books for themselves');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountGroupSize({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGroupSize({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['list', 'tiles'])('says what matters as “%s”', async (design) => {
    mountGroupSize({ design });

    expect(
      (await screen.findAllByText('Just you', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountGroupSize({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BookingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideBookingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GroupSizeWidget);
    return repository;
  }
});
