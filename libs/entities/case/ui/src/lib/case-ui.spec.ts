import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { caseMother } from '@marketplace/entities/case/testing';
import { screen } from '@testing-library/dom';
import { CaseCard } from './case-card/case-card';
import { CaseLabel } from './case-label/case-label';
import { provideRouter } from '@angular/router';

describe('the views of a case', () => {
  it('shows a card with a link to it', async () => {
    mount(CaseCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(CaseLabel);

    expect(await screen.findByText('New')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const supportCase = caseMother.build({
    ...{ id: 'demo:1', subject: 'Comet', status: 'new' },

    openedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('case', () => supportCase)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
