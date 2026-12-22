import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { AreaMenu, WorkArea } from './area-menu';

const STUDIO: WorkArea = {
  path: 'studio',
  label: 'Studio',
  icon: 'sliders',
  group: 'The market',
};
const WAREHOUSE: WorkArea = {
  path: 'warehouse',
  label: 'Warehouse',
  icon: 'package',
  group: 'Goods',
};

describe(AreaMenu, () => {
  it('leads to the other parts, group by group', async () => {
    openMenu([STUDIO, WAREHOUSE]);

    const button = screen.getByRole('button', { name: 'Go to another part' });
    expect(button.textContent).toContain('Studio');
    await userEvent.click(button);

    const goods = await screen.findByRole('group', { name: 'Goods' });
    const [link] = within(goods).getAllByRole('menuitem');
    expect(link.getAttribute('href')).toBe('/cars/warehouse');
  });

  it('is no button for somebody who works in one part only', () => {
    openMenu([STUDIO]);

    expect(screen.getByText('Studio')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  function openMenu(areas: readonly WorkArea[]) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'cars' }), provideRouter([])],
    });
    TestBed.createComponent(AreaMenu, {
      bindings: [
        inputBinding('areas', () => areas),
        inputBinding('current', () => 'studio'),
      ],
    });
    TestBed.tick();
  }
});
