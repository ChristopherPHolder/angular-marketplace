import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ListingMinimalCard } from '../listing-minimal-card/listing-minimal-card';
import { ListingCardPicture } from './listing-card-picture';

const SAVE = { name: 'saved.toggle', params: { listingId: 'demo:1' } };

describe(ListingCardPicture, () => {
  it('saves it with the heart', async () => {
    const { actions } = await mountCard();

    await userEvent.click(getHeart());

    expect(actions.ran()).toEqual([SAVE]);
  });

  it('says when it is saved already', async () => {
    const { actions } = await mountCard();

    actions.setOn('saved.toggle');

    await expect
      .poll(() => getHeart().getAttribute('aria-pressed'))
      .toBe('true');
  });

  it('says when an auction ends, and nothing once it is over', async () => {
    const inHours = (hours: number) => ({
      saleMode: 'auction' as const,
      endsAt: new Date(Date.now() + hours * 3_600_000 + 60_000).toISOString(),
    });

    await mountCard({ listing: inHours(5) });
    expect(screen.getByText('Ends in 5 hours')).toBeInstanceOf(HTMLElement);

    TestBed.resetTestingModule();
    await mountCard({ listing: inHours(-5) });
    expect(screen.queryByText(/^Ends/)).toBeNull();
  });

  it('has no buttons where nobody can buy it', async () => {
    await mountCard({ link: '' });

    expect(screen.queryByRole('button')).toBeNull();
  });

  it('turns to the next picture and back under a finger', async () => {
    await mountCard({ swiping: 'next-image' });

    swipe('left');
    await expect.poll(readPicture).toBe('/side.jpg');
    swipe('left');
    await expect.poll(readPicture).toBe('/back.jpg');
    // There is no fourth.
    swipe('left');
    swipe('right');

    await expect.poll(readPicture).toBe('/side.jpg');
  });

  it('shows the second picture to a mouse', async () => {
    const { card } = await mountCard({ pointing: 'second-image' });

    await userEvent.hover(card);
    await expect.poll(readPicture).toBe('/side.jpg');

    await userEvent.unhover(card);
    await expect.poll(readPicture).toBe('/front.jpg');
  });

  it('saves to the right, and never takes it back that way', async () => {
    const { actions } = await mountCard({ swiping: 'save-or-skip' });

    swipe('right');
    expect(actions.ran()).toEqual([SAVE]);

    actions.setOn('saved.toggle');
    swipe('right');
    expect(actions.ran()).toEqual([SAVE]);
  });

  it('skips to the left, until somebody wants it back', async () => {
    await mountCard({ swiping: 'save-or-skip' });

    swipe('left');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    await expect.poll(() => getHeart()).toBeInstanceOf(HTMLElement);
  });

  const getHeart = () =>
    screen.getByRole('button', { name: 'Save it for later: Harbour loft' });

  /** The one in sight. */
  const readPicture = () =>
    document.querySelector('ds-image.shown img')?.getAttribute('src');

  function swipe(to: 'left' | 'right') {
    const touch = (type: string, clientX: number) =>
      screen.getByRole('link').dispatchEvent(
        new PointerEvent(type, {
          clientX,
          bubbles: true,
          pointerId: 1,
          pointerType: 'touch',
          isPrimary: true,
        }),
      );
    const end = to === 'left' ? 80 : 320;
    touch('pointerdown', 200);
    touch('pointermove', end);
    touch('pointerup', end);
  }

  async function mountCard({
    swiping = 'nothing',
    pointing = 'nothing',
    link = 'listing/details/demo:1',
    listing: more = {} as Partial<Listing>,
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideActionsFake(),
        provideMarket({
          market: 'orbit',
          interactions: {
            'swiping-a-card': swiping,
            'pointing-at-a-card': pointing,
          },
        }),
      ],
    });
    const size = { width: 800, height: 600, alt: '' };
    const listing = listingMother.build({
      id: 'demo:1',
      status: 'live',
      ...more,
      title: 'Harbour loft',
      pictures: ['/front.jpg', '/side.jpg', '/back.jpg'].map((src) => ({
        ...size,
        src,
      })),
    });
    const { nativeElement } = TestBed.createComponent(ListingMinimalCard, {
      bindings: [
        inputBinding('listing', () => listing),
        inputBinding('link', () => link),
      ],
    });
    await screen.findByText('Harbour loft');
    return {
      card: nativeElement as HTMLElement,
      actions: TestBed.inject(ActionsFake),
    };
  }
});
