import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/listing/media/testing';
import { View360Options } from '../view360-options';
import { View360Settings } from '../view360-settings/view360-settings';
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

  it.each(['full', 'compact', 'drag', 'slider', 'all-sides'])(
    'says what matters as “%s”',
    async (design) => {
      mountView360({ design });

      expect(
        (await screen.findAllByAltText(listing.pictures[0].alt)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(View360Widget);
    return repository;
  }

  function mountSettings(options: Partial<View360Options>) {
    const optionsChange = vi.fn<(options: Partial<View360Options>) => void>();
    TestBed.createComponent(View360Settings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
