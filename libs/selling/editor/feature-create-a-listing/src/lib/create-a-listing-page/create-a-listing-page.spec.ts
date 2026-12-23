import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { ListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideEditorFakes } from '@marketplace/selling/editor/testing';
import { EMPTY_EDITOR, EditorValues } from '@marketplace/selling/editor/util';
import { CreateAListingPage } from './create-a-listing-page';

const READY: EditorValues = {
  ...EMPTY_EDITOR,
  type: 'bike',
  categoryId: 'demo:1',
  title: 'Town bike',
  attributes: { gears: 7 },
  pictures: [{ src: '/a.jpg', alt: 'The bike', width: 800, height: 600 }],
  amount: 240,
  location: {
    city: 'Harlow',
    country: 'GB',
    coordinates: { latitude: 1, longitude: 2 },
  },
};

describe(CreateAListingPage, () => {
  it('asks what this market asks about a bike', async () => {
    openPage({ ...EMPTY_EDITOR, type: 'bike', categoryId: 'demo:1' });

    await goTo('Name and details');

    expect(await screen.findByLabelText(/Gears/)).toBeInstanceOf(HTMLElement);
  });

  it('knows what somebody wrote yesterday', async () => {
    openPage(READY);

    await goTo('Name and details');

    await expect
      .poll(
        () =>
          screen.queryByRole<HTMLInputElement>('textbox', { name: /^Name/ })
            ?.value,
      )
      .toBe('Town bike');
  });

  it('puts it up for sale and starts again with nothing', async () => {
    const { listingFake, storage } = openPage(READY);
    await goTo('Look it over');

    await userEvent.click(
      screen.getByRole('button', { name: 'Put it up for sale' }),
    );

    expect(await screen.findByText('Town bike is with us')).toBeInstanceOf(
      HTMLElement,
    );
    expect(listingFake.getListings()).toMatchObject([
      { title: 'Town bike', status: 'review', categoryId: 'demo:1' },
    ]);
    expect(storage.get('selling/editor/new')).toMatchObject({ title: '' });
  });

  it('says what is missing and leads there', async () => {
    openPage({ ...READY, title: '' });
    await goTo('Look it over');

    expect(
      screen.getByRole<HTMLButtonElement>('button', {
        name: 'Put it up for sale',
      }).disabled,
    ).toBe(true);
    await userEvent.click(
      screen.getByRole('button', { name: /Give it a name/ }),
    );

    await expect
      .poll(() => screen.queryByRole('group', { name: 'Name and details' }))
      .not.toBeNull();
  });

  it('keeps everything when sending fails', async () => {
    const { listingFake, storage } = openPage(READY);
    listingFake.refuse(500);
    await goTo('Look it over');

    await userEvent.click(
      screen.getByRole('button', { name: 'Put it up for sale' }),
    );

    expect(await screen.findByText(/Everything is still here/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(storage.get('selling/editor/new')).toMatchObject({
      title: 'Town bike',
    });
  });

  async function goTo(step: string) {
    await userEvent.click(
      await screen.findByRole('button', { name: new RegExp(step) }),
    );
    await screen.findByRole('group', { name: step });
    if (step === 'Look it over')
      await screen.findByRole('button', { name: 'Put it up for sale' });
  }

  function openPage(started: EditorValues) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideEditorFakes({ listings: [] })],
    });
    const storage = TestBed.inject(BrowserStorage);
    storage.set('selling/editor/new', started);
    TestBed.createComponent(CreateAListingPage);
    return { storage, listingFake: TestBed.inject(ListingRepositoryFake) };
  }
});
