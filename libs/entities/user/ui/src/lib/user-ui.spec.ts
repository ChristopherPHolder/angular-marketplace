import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { userMother } from '@marketplace/entities/user/testing';
import { screen } from '@testing-library/dom';
import { UserCard } from './user-card/user-card';
import { UserHighlight } from './user-highlight/user-highlight';
import { UserLabel } from './user-label/user-label';
import { UserRow } from './user-row/user-row';
import { UserTile } from './user-tile/user-tile';
import { provideRouter } from '@angular/router';

describe('the views of a person', () => {
  it('shows a card with a link to it', async () => {
    mount(UserCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Active').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', UserRow],
    ['tile', UserTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(UserLabel);

    expect(await screen.findByText('Active')).toBeTruthy();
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
