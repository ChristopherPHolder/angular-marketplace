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
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/listing/media/testing';
import { View360Widget } from '../view360-widget/view360-widget';

const listing = listingMother.build({ id: 'demo:1' });

describe(View360Widget, () => {
  it('turns to the next side', async () => {
    mountView360();
    await screen.findByText('Side 1 of 3');

    await userEvent.click(screen.getByRole('button', { name: 'Turn right' }));

    expect(await screen.findByText('Side 2 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('goes all the way around', async () => {
    mountView360();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Turn left' }),
    );

    expect(await screen.findByText('Side 3 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountView360({ seed: { listings: [{ ...listing, pictures: [] }] } });

    const words = await screen.findByText(
      'There are no pictures from all sides yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountView360({
      seed: { listings: [{ ...listing, pictures: [] }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are no pictures from all sides yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountView360({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountView360({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountView360();

    expect(
      (await screen.findAllByAltText(listing.pictures[0].alt)).length,
    ).toBeGreaterThan(0);
  });

  function mountView360({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MediaSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideMediaFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(View360Widget);
    return repository;
  }
});
