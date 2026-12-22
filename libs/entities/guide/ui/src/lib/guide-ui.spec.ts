import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { guideMother } from '@marketplace/entities/guide/testing';
import { screen } from '@testing-library/dom';
import { GuideCard } from './guide-card/guide-card';
import { GuideLabel } from './guide-label/guide-label';
import { GuideRow } from './guide-row/guide-row';
import { GuideSkeleton } from './guide-skeleton/guide-skeleton';
import { GuideTile } from './guide-tile/guide-tile';
import { provideRouter } from '@angular/router';

describe('the views of a guide', () => {
  it('shows a card with a link to it', async () => {
    mount(GuideCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', GuideRow],
    ['tile', GuideTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(GuideLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(GuideCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-guide-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(GuideSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading guides');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const guide = guideMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'published' }),
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('guide', () => guide)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
