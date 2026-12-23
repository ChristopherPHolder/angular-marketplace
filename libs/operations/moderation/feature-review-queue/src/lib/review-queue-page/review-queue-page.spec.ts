import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RecordHistoriesFake } from '@marketplace/core/activity/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  ModerationSeed,
  provideModerationFakes,
} from '@marketplace/operations/moderation/testing';
import { ReviewQueuePage } from './review-queue-page';

const description =
  'Worn twice, in very good condition, and it comes with the box.';
const OLDEST = waiting('demo:1', 'Comet 3', '2026-03-01');
const REPLICA = waiting('demo:2', 'Orrin replica', '2026-03-02');
const NEWEST = waiting('demo:3', 'Fennel field kit', '2026-03-03');

describe(ReviewQueuePage, () => {
  it('goes through the queue with nothing but keys', async () => {
    const { listings } = await openQueue();

    await userEvent.keyboard('j');
    await opened('Comet 3');
    await userEvent.keyboard('a');
    await opened(/^Orrin ?replica$/);
    await userEvent.keyboard('a');
    await opened('Fennel field kit');

    // The first one is on its way. The second can still be taken back.
    await expect.poll(() => statusOf(listings, 'demo:1')).toBe('live');
    expect(statusOf(listings, 'demo:2')).toBe('review');
    expect(screen.getByText('1 waiting', { exact: false })).toBeTruthy();

    await userEvent.keyboard('z');
    await opened(/^Orrin ?replica$/);
  });

  it('goes through the queue with buttons, for people without keys', async () => {
    const { listings } = await openQueue('?listing=demo:1');
    await opened('Comet 3');
    expect(move('Previous').disabled).toBe(true);
    expect(move('Take it back').disabled).toBe(true);

    await userEvent.click(move('Next'));
    await opened(/^Orrin ?replica$/);
    await userEvent.click(
      screen.getByRole('button', { name: 'Let it go live' }),
    );
    await opened('Fennel field kit');
    expect(move('Next').disabled).toBe(true);

    await userEvent.click(move('Take it back'));
    await opened(/^Orrin ?replica$/);
    expect(statusOf(listings, 'demo:2')).toBe('review');
  });

  it('sends one back with the reason a hint points to', async () => {
    const { listings, histories } = await openQueue('?listing=demo:2');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Say no because of this' }),
    );

    await expect(
      screen.findByRole('radio', { name: 'It may not be sold here' }),
    ).resolves.toHaveProperty('checked', true);
    await userEvent.click(screen.getByRole('button', { name: 'Send it back' }));
    await opened('Fennel field kit');
    await userEvent.keyboard('a');

    await expect.poll(() => statusOf(listings, 'demo:2')).toBe('rejected');
    await expect
      .poll(() => histories.entriesOf({ entities: 'listings', id: 'demo:2' }))
      .toMatchObject([{ text: expect.stringContaining('can’t be sold here') }]);
  });

  it('puts what looks worst on top, and keeps that in the address', async () => {
    const { router } = await openQueue();

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Sort by' }),
      'serious',
    );

    await expect
      .poll(() => titlesOf(screen.getByRole('region', { name: 'Waiting' })))
      .toEqual(['Orrin replica', 'Comet 3', 'Fennel field kit']);
    await expect.poll(() => router.url).toBe('/?sort=serious');
  });

  it('leaves a listing to somebody else after asking for a second look', async () => {
    await openQueue('?listing=demo:1', {
      desk: {
        looks: [{ listingId: 'demo:1', personName: 'Dora', isMine: false }],
        secondLooks: [
          {
            listingId: 'demo:1',
            question: 'Is this one real?',
            askedByName: 'Noor Vale',
            askedAt: '2026-03-09T12:00:00Z',
            isMine: true,
          },
        ],
      },
    });

    await expect(
      screen.findByText('Is this one real?'),
    ).resolves.toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Dora has this open right now.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Let it go live' })).toBeNull();
  });

  it('offers no decision to people who may only look', async () => {
    const { listings } = await openQueue('?listing=demo:1', {
      permissions: ['operations.moderation.view'],
    });
    await screen.findByText('You can look, but not decide.');

    await userEvent.keyboard('ar');

    expect(statusOf(listings, 'demo:1')).toBe('review');
    expect(screen.queryByRole('radiogroup', { name: 'Why?' })).toBeNull();
  });

  it('says so when a link leads to one that is decided', async () => {
    await openQueue('?listing=demo:9', {
      listings: [
        OLDEST,
        listingMother.build({ id: 'demo:9', title: 'Sold', status: 'live' }),
      ],
    });

    await expect(
      screen.findByText('Nothing to decide here.'),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  async function openQueue(address = '', seed: ModerationSeed = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideModerationFakes({
          listings: [NEWEST, REPLICA, OLDEST],
          ...seed,
        }),
        provideRouter([{ path: '', component: ReviewQueuePage }]),
      ],
    });
    await RouterTestingHarness.create(`/${address}`);
    await screen.findByText(/\d waiting/);
    return {
      listings: TestBed.inject(ListingRepositoryFake),
      histories: TestBed.inject(RecordHistoriesFake),
      router: TestBed.inject(Router),
    };
  }

  const move = (name: string) =>
    within(
      screen.getByRole('group', { name: 'Go through the queue' }),
    ).getByRole<HTMLButtonElement>('button', { name });

  /**
   * Its title is the heading on the right. The testing library drops spaces
   * around marked words, browsers don't.
   */
  const opened = (title: string | RegExp) =>
    within(screen.getByRole('region', { name: 'The open listing' })).findByRole(
      'heading',
      { name: title },
    );
});

function waiting(id: string, title: string, publishedAt: string) {
  return listingMother.build({
    id,
    title,
    publishedAt,
    description,
    status: 'review',
  });
}

const titlesOf = (list: HTMLElement) =>
  within(list)
    .getAllByRole('listitem')
    .map((one) => one.querySelector('strong')?.textContent);

const statusOf = (listings: ListingRepositoryFake, id: string) =>
  listings.getListings().find((one) => one.id === id)?.status;
