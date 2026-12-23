import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { companyMother } from '@marketplace/entities/company/testing';
import { screen } from '@testing-library/dom';
import { CompanyCard } from './company-card/company-card';
import { CompanyHighlight } from './company-highlight/company-highlight';
import { CompanyLabel } from './company-label/company-label';
import { CompanyRow } from './company-row/company-row';
import { CompanyTile } from './company-tile/company-tile';
import { provideRouter } from '@angular/router';

describe('the views of a company', () => {
  it('shows a card with a link to it', async () => {
    mount(CompanyCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Nothing agreed yet').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CompanyRow],
    ['tile', CompanyTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(CompanyLabel);

    expect(await screen.findByText('Nothing agreed yet')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const company = companyMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'prospect' },

    since: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('company', () => company)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
