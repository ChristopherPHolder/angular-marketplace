import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellerCard } from './seller-card/seller-card';
import { SellerHeader } from './seller-header/seller-header';
import { SellerHoverCard } from './seller-hover-card/seller-hover-card';
import { SellerLabel } from './seller-label/seller-label';
import { SellerPicker } from './seller-picker/seller-picker';
import { SellerRow } from './seller-row/seller-row';
import { SellerSkeleton } from './seller-skeleton/seller-skeleton';
import { SellerSummary } from './seller-summary/seller-summary';
import { SellerTile } from './seller-tile/seller-tile';

import { provideRouter } from '@angular/router';

describe('the views of a seller', () => {
  it('shows a card with a link to it', async () => {
    mount(SellerCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Waiting for approval').length).toBeGreaterThan(
      0,
    );
  });

  it.each<[string, Type<unknown>]>([
    ['row', SellerRow],
    ['tile', SellerTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(SellerHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(SellerLabel);

    expect(await screen.findByText('Waiting for approval')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(SellerCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-seller-label')).toBeNull();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(SellerSummary);

    expect((await screen.findAllByText('Here since')).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(SellerHoverCard);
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
    const sellers = [
      sellerMother.build({ id: 'demo:1', name: 'Comet', status: 'pending' }),
      sellerMother.build({ id: 'demo:2', name: 'Zephyr', status: 'pending' }),
    ];
    TestBed.createComponent(SellerPicker, {
      bindings: [
        inputBinding('sellers', () => sellers),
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
    TestBed.createComponent(SellerSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading sellers');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const seller = sellerMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'pending' },
    ...(isUsual && { status: 'active' }),

    joinedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('seller', () => seller)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
