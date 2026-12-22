import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { promotionMother } from '@marketplace/entities/promotion/testing';
import { screen } from '@testing-library/dom';
import { PromotionCard } from './promotion-card/promotion-card';
import { PromotionLabel } from './promotion-label/promotion-label';
import { PromotionSkeleton } from './promotion-skeleton/promotion-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a promotion', () => {
  it('shows a card with a link to it', async () => {
    mount(PromotionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(PromotionLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(PromotionSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading promotions');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const promotion = promotionMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('promotion', () => promotion)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
