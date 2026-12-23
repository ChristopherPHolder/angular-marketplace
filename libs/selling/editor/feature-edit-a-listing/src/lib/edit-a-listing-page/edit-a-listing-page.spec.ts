import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideEditorFakes } from '@marketplace/selling/editor/testing';
import { EditAListingPage } from './edit-a-listing-page';

const bike = listingMother.build({
  id: 'demo:1',
  title: 'Town bike',
  type: 'bike',
  categoryId: 'demo:1',
  attributes: { gears: 7 },
  status: 'live',
  saleMode: 'fixed-price',
  bids: 0,
  quantity: 1,
});

describe(EditAListingPage, () => {
  it('saves only what is different', async () => {
    const { listingFake } = openPage();
    await rename('Town bike, blue');
    // Somebody bought it in the meantime.
    listingFake.setListings([{ ...bike, quantity: 0 }]);

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Everything is saved')).toBeInstanceOf(
      HTMLElement,
    );
    expect(listingFake.getListings()).toMatchObject([
      { title: 'Town bike, blue', quantity: 0 },
    ]);
  });

  it('goes back and forth again', async () => {
    openPage();
    await rename('Bicycle');
    expect(screen.getByText('1 changes')).toBeInstanceOf(HTMLElement);

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    await expect.poll(() => nameField().value).toBe('Town bike');

    await userEvent.click(screen.getByRole('button', { name: 'Redo' }));
    await expect.poll(() => nameField().value).toBe('Bicycle');
  });

  it('keeps the changes when saving fails', async () => {
    const { listingFake } = openPage();
    await rename('Bicycle');
    listingFake.refuse(500);

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText(/That wasn’t saved/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(nameField().value).toBe('Bicycle');
  });

  it('hands in one that came back, with what was changed', async () => {
    const { listingFake } = openPage({ ...bike, status: 'rejected' });
    await rename('Bicycle');

    await userEvent.click(
      screen.getByRole('button', { name: 'Put it up for sale' }),
    );

    await expect
      .poll(() => listingFake.getListings())
      .toMatchObject([{ title: 'Bicycle', status: 'review' }]);
  });

  const nameField = () =>
    screen.getByRole<HTMLInputElement>('textbox', { name: /^Name/ });

  async function rename(title: string) {
    await screen.findByRole('heading', { name: 'Town bike' });
    await userEvent.clear(nameField());
    await userEvent.type(nameField(), title);
  }

  function openPage(listing: Listing = bike) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideEditorFakes({ listings: [listing] }),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(EditAListingPage);
    return { listingFake: TestBed.inject(ListingRepositoryFake) };
  }
});
