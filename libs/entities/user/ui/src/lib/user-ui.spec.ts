import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { userMother } from '@marketplace/entities/user/testing';
import { screen } from '@testing-library/dom';
import { UserCard } from './user-card/user-card';
import { UserLabel } from './user-label/user-label';
import { UserSkeleton } from './user-skeleton/user-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a person', () => {
  it('shows a card with a link to it', async () => {
    mount(UserCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Active').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(UserLabel);

    expect(await screen.findByText('Active')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(UserSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading people');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const user = userMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'active' },

    joinedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('user', () => user)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
