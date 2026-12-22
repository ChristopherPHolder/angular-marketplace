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
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { ShareMenuOptions } from '../share-menu-options';
import { ShareMenuSettings } from '../share-menu-settings/share-menu-settings';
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
    mountShareMenu({ design: 'sheet' });
    await user.click(await screen.findByRole('button', { name: 'Share' }));

    await user.click(
      await screen.findByRole('button', { name: 'Copy the link' }),
    );

    expect(await screen.findByText('Link copied')).toBeInstanceOf(HTMLElement);
  });

  it('draws a code for the phone', async () => {
    mountShareMenu({ design: 'with-a-code-to-scan' });

    const code = await screen.findByRole('img', {
      name: 'Code to open this page on a phone',
    });
    expect(code.querySelector('path')?.getAttribute('d')).toMatch(
      /^M0 0h1v1h-1z/,
    );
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

  it.each(['menu', 'sheet', 'with-a-code-to-scan'])(
    'says what matters as “%s”',
    async (design) => {
      mountShareMenu({ design });

      expect(
        (await screen.findAllByRole('button', { name: 'Share' })).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'What goes with the link': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ text: 'Something of our own' });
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
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ShareMenuWidget);
    return repository;
  }

  function mountSettings(options: Partial<ShareMenuOptions>) {
    const optionsChange = vi.fn<(options: Partial<ShareMenuOptions>) => void>();
    TestBed.createComponent(ShareMenuSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
