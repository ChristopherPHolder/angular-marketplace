import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { reviewMother } from '@marketplace/entities/review/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ReviewCard } from './review-card/review-card';
import { ReviewHeader } from './review-header/review-header';
import { ReviewHoverCard } from './review-hover-card/review-hover-card';
import { ReviewLabel } from './review-label/review-label';
import { ReviewPicker } from './review-picker/review-picker';
import { ReviewRow } from './review-row/review-row';
import { ReviewSkeleton } from './review-skeleton/review-skeleton';
import { ReviewSummary } from './review-summary/review-summary';
import { ReviewTile } from './review-tile/review-tile';

import { provideRouter } from '@angular/router';

describe('the views of a review', () => {
  it('shows a card with a link to it', async () => {
    mount(ReviewCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('In review').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ReviewRow],
    ['tile', ReviewTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(ReviewHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(ReviewLabel);

    expect(await screen.findByText('In review')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(ReviewCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-review-label')).toBeNull();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(ReviewSummary);

    expect((await screen.findAllByText('Written')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(ReviewHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const reviews = [
      reviewMother.build({ id: 'demo:1', title: 'Comet', status: 'pending' }),
      reviewMother.build({ id: 'demo:2', title: 'Zephyr', status: 'pending' }),
    ];
    TestBed.createComponent(ReviewPicker, {
      bindings: [
        inputBinding('reviews', () => reviews),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ReviewSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading reviews');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const review = reviewMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'pending' },
    ...(isUsual && { status: 'published' }),

    writtenAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('review', () => review)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
