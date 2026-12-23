import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { CoverComparison } from './cover-comparison';

describe(CoverComparison, () => {
  it('says for every risk which covers pay', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ language: 'en' })],
    });
    TestBed.createComponent(CoverComparison, {
      bindings: [inputBinding('chosen', () => 'Comfort')],
    });

    const row = await screen.findByRole('row', {
      name: /Damage somebody else did/,
    });

    expect(
      within(row)
        .getAllByRole('img')
        .map((icon) => icon.getAttribute('aria-label')),
    ).toEqual(['No', 'Yes', 'Yes']);
  });
});
