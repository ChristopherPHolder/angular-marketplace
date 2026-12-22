import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { ShareMenuWidget } from '../share-menu-widget/share-menu-widget';

const listing = listingMother.build({ id: 'demo:1' });

describe(ShareMenuWidget, () => {
  it('hands the listing over to where somebody sends it', async () => {
    mountShareMenu({ options: { text: 'Is this for you?' } });

    await userEvent.click(await screen.findByRole('button', { name: 'Share' }));

    const email = await screen.findByRole('link', { name: 'Email' });
    expect(email.getAttribute('href')).toContain(
      `subject=${encodeURIComponent(listing.title)}`,
    );
    expect(email.getAttribute('href')).toContain('Is%20this%20for%20you%3F');
  });

  it('says that the link was copied', async () => {
    const user = userEvent.setup();
    mountShareMenu();
    await user.click(await screen.findByRole('button', { name: 'Share' }));

    await user.click(
      await screen.findByRole('button', { name: 'Copy the link' }),
    );

    expect(await screen.findByText('Link copied')).toBeInstanceOf(HTMLElement);
  });

  it('needs a page that is about one', async () => {
    mountShareMenu({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountShareMenu({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountShareMenu();

    expect(
      (await screen.findAllByRole('button', { name: 'Share' })).length,
    ).toBeGreaterThan(0);
  });

  function mountShareMenu({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DetailsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ShareMenuWidget);
    return repository;
  }
});
