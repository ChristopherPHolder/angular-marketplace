import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { LookAlike } from '@marketplace/operations/moderation/util';
import { LookAlikes } from './look-alikes';

const STRANGER: LookAlike = {
  listing: listingMother.build({ id: 'demo:2', sellerName: 'Studio Orrin' }),
  words: 0.2,
  pictures: [{ mine: 0, theirs: 0, likeness: 0.94 }],
  isSameSeller: false,
};

describe(LookAlikes, () => {
  it('says what is the same, and how much', async () => {
    mountFound([
      STRANGER,
      {
        ...STRANGER,
        listing: listingMother.build({ id: 'demo:3' }),
        words: 0.9,
        pictures: [],
        isSameSeller: true,
      },
    ]);

    const [stranger, own] = await screen.findAllByRole('listitem');

    expect(stranger.textContent).toMatch(/Studio Orrin.*Same picture: 94/s);
    expect(own.textContent).toMatch(/Of the same seller.*Same words: 90/s);
    expect(within(own).queryByRole('button')).toBeNull();
  });

  it('compares the pictures in three ways', async () => {
    mountFound([STRANGER]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare the pictures' }),
    );
    expect(await screen.findAllByRole('figure')).toHaveLength(2);
    expect(screen.queryByRole('slider')).toBeNull();

    await userEvent.click(
      screen.getByRole('radio', { name: 'One over the other' }),
    );
    expect(await screen.findByRole('slider')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing looks like it', async () => {
    mountFound([]);

    await expect(
      screen.findByText('Nothing here looks like it.'),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  function mountFound(found: readonly LookAlike[]) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(LookAlikes, {
      bindings: [
        inputBinding('listing', () => listingMother.build({ id: 'demo:1' })),
        inputBinding('found', () => found),
      ],
    });
  }
});
