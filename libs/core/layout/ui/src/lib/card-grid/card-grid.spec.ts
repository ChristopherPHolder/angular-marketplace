import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { CardGrid } from './card-grid';

describe(CardGrid, () => {
  it('stays a list, with all of them in one row where there is room', async () => {
    TestBed.createComponent(FourCards);

    const list = await screen.findByRole('list');
    await expect.poll(() => list.style.getPropertyValue('--row')).toBe('4');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  @Component({
    imports: [CardGrid],
    template: `<core-card-grid small [row]="4">
      <li>Lantern</li>
      <li>Compass</li>
    </core-card-grid>`,
  })
  class FourCards {}
});
