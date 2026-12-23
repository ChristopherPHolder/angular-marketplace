import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { policyMother } from '@marketplace/entities/policy/testing';
import { screen } from '@testing-library/dom';
import { PolicyCard } from './policy-card/policy-card';
import { PolicyHighlight } from './policy-highlight/policy-highlight';
import { PolicyLabel } from './policy-label/policy-label';
import { PolicyRow } from './policy-row/policy-row';
import { PolicyTile } from './policy-tile/policy-tile';
import { provideRouter } from '@angular/router';

describe('the views of a policy', () => {
  it('shows a card with a link to it', async () => {
    mount(PolicyCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PolicyRow],
    ['tile', PolicyTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(PolicyLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const policy = policyMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    effectiveAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('policy', () => policy)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
