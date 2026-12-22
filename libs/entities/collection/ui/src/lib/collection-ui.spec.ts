import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { collectionMother } from '@marketplace/entities/collection/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CollectionCard } from './collection-card/collection-card';
import { CollectionHeader } from './collection-header/collection-header';
import { CollectionHoverCard } from './collection-hover-card/collection-hover-card';
import { CollectionLabel } from './collection-label/collection-label';
import { CollectionPicker } from './collection-picker/collection-picker';
import { CollectionRow } from './collection-row/collection-row';
import { CollectionSkeleton } from './collection-skeleton/collection-skeleton';
import { CollectionSummary } from './collection-summary/collection-summary';
import { CollectionTile } from './collection-tile/collection-tile';

import { provideRouter } from '@angular/router';

describe('the views of a collection', () => {
  it('shows a card with a link to it', async () => {
    mount(CollectionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CollectionRow],
    ['tile', CollectionTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(CollectionHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(CollectionLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(CollectionCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-collection-label')).toBeNull();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(CollectionSummary);

    expect((await screen.findAllByText('Updated')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(CollectionHoverCard);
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
    const collections = [
      collectionMother.build({ id: 'demo:1', name: 'Comet', status: 'draft' }),
      collectionMother.build({ id: 'demo:2', name: 'Zephyr', status: 'draft' }),
    ];
    TestBed.createComponent(CollectionPicker, {
      bindings: [
        inputBinding('collections', () => collections),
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
    TestBed.createComponent(CollectionSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading collections');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const collection = collectionMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'published' }),

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('collection', () => collection)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
