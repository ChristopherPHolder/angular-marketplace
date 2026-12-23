import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BrowserStorage } from '@marketplace/core/storage/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideEditorFakes } from '@marketplace/selling/editor/testing';
import { EMPTY_EDITOR } from '@marketplace/selling/editor/util';
import { DraftsPage } from './drafts-page';

const ready = listingMother.build({
  id: 'demo:1',
  title: 'Town bike',
  type: 'bike',
  attributes: { gears: 7 },
  status: 'draft',
});
const unfinished = listingMother.build({
  id: 'demo:2',
  title: 'Cargo bike',
  type: 'bike',
  attributes: {},
  status: 'draft',
});

describe(DraftsPage, () => {
  it('says what comes next, and lets only finished ones go', async () => {
    openPage();

    expect(
      await screen.findByText(/^Next: Answer 1 more questions/),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('button', { name: 'Put it up for sale' }),
    ).toHaveLength(1);
  });

  it('hands one in', async () => {
    const { listingFake } = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it up for sale' }),
    );

    await expect.poll(() => screen.queryByText('Town bike')).toBeNull();
    expect(await listingFake.get('demo:1')).toMatchObject({ status: 'review' });
  });

  it('deletes one after asking twice', async () => {
    const { listingFake } = openPage();
    const [first] = await screen.findAllByRole('button', { name: 'Delete' });
    await userEvent.click(first);
    expect(listingFake.getListings()).toHaveLength(2);

    await userEvent.click(
      screen.getByRole('button', { name: 'Yes, delete it' }),
    );

    await expect.poll(() => listingFake.getListings()).toHaveLength(1);
  });

  it('remembers what was only started in this browser', async () => {
    openPage('Folding bike');

    expect(await screen.findByText(/“Folding bike”/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(started?: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideEditorFakes({ listings: [ready, unfinished] }),
      ],
    });
    if (started)
      TestBed.inject(BrowserStorage).set('selling/editor/new', {
        ...EMPTY_EDITOR,
        title: started,
      });
    TestBed.createComponent(DraftsPage);
    return { listingFake: TestBed.inject(ListingRepositoryFake) };
  }
});
