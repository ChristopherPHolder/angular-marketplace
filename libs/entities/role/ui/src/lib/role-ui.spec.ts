import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { roleMother } from '@marketplace/entities/role/testing';
import { screen } from '@testing-library/dom';
import { RoleCard } from './role-card/role-card';
import { RoleHighlight } from './role-highlight/role-highlight';
import { RoleLabel } from './role-label/role-label';
import { RoleRow } from './role-row/role-row';
import { RoleTile } from './role-tile/role-tile';
import { provideRouter } from '@angular/router';

describe('the views of a role', () => {
  it('shows a card with a link to it', async () => {
    mount(RoleCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', RoleRow],
    ['tile', RoleTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(RoleLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const role = roleMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('role', () => role)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
