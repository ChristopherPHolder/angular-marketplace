import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { FileSaver } from '@marketplace/core/documents/util';
import { answerPlaces, createFoundPlace } from '@marketplace/core/maps/testing';
import { ListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideEditorFakes } from '@marketplace/selling/editor/testing';
import { ImportListingsPage } from './import-listings-page';

const TABLE = `Title;Preis;Gears;Shelf
Town bike;1.240,50;7;A3
Cargo bike;900;3;A4`;

describe(ImportListingsPage, () => {
  it('turns a table into listings', async () => {
    const { listingFake } = openPage();
    await bring(TABLE);
    expect(await screen.findByText('We leave out: Shelf')).toBeInstanceOf(
      HTMLElement,
    );

    await next();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Keep them as drafts' }),
    );

    expect(await screen.findByText('2 listings added')).toBeInstanceOf(
      HTMLElement,
    );
    expect(listingFake.getListings()).toHaveLength(2);
    expect(listingFake.getListings()).toContainEqual(
      expect.objectContaining({
        title: 'Town bike',
        status: 'draft',
        type: 'bike',
        price: expect.objectContaining({ amount: 1240.5 }),
        attributes: { gears: 7 },
      }),
    );
  });

  it('gives back what didn’t work, to try it again', async () => {
    const { listingFake, saver } = openPage();
    await bring(TABLE);
    await next();
    listingFake.refuse(500);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Keep them as drafts' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save them as a table' }),
    );

    expect(saver.saved).toContain('Cargo bike,900,3,A4');
  });

  it('says so when there is no table in it', async () => {
    openPage();

    await bring('only words');

    expect(await screen.findByText(/There is no table in it/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  const next = async () =>
    userEvent.click(await screen.findByRole('button', { name: 'Next' }));

  async function bring(table: string) {
    await userEvent.selectOptions(
      await screen.findByLabelText('Where should people find it?'),
      await screen.findByRole('option', { name: 'Town bikes' }),
    );
    await userEvent.type(screen.getByLabelText('Town'), 'Harl');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Harlow' }),
    );
    await next();
    const field = await screen.findByLabelText('Paste the cells');
    await userEvent.click(field);
    await userEvent.paste(table);
    await userEvent.click(screen.getByRole('button', { name: 'Read it' }));
  }

  function openPage() {
    const saver = new SaverFake();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideEditorFakes({ listings: [] }),
        { provide: FileSaver, useValue: saver },
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'maps/places',
      answerPlaces([createFoundPlace('Harlow')]),
    );
    TestBed.createComponent(ImportListingsPage);
    return { saver, listingFake: TestBed.inject(ListingRepositoryFake) };
  }
});

class SaverFake implements Pick<FileSaver, 'saveCsv'> {
  saved = '';

  saveCsv(_name: string, csv: string): void {
    this.saved = csv;
  }
}
