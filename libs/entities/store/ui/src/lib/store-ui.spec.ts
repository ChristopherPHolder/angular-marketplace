import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { storeMother } from '@marketplace/entities/store/testing';
import { screen } from '@testing-library/dom';
import { StoreCard } from './store-card/store-card';
import { StoreLabel } from './store-label/store-label';
import { StoreRow } from './store-row/store-row';
import { StoreSkeleton } from './store-skeleton/store-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a store', () => {
  it('shows a card with a link to it', async () => {
    mount(StoreCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', StoreRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(StoreLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(StoreSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading stores');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const store = storeMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'planned' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('store', () => store)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
