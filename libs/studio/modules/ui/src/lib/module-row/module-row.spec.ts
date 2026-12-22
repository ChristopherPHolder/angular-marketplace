import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ModuleRow } from './module-row';

describe(ModuleRow, () => {
  it('warns about what goes along, before somebody switches it off', async () => {
    const switched = mountRow({ neededBy: ['Checkout', 'Bundles'] });
    await screen.findByText('Without it, these go as well: Checkout, Bundles');

    await userEvent.click(screen.getByRole('switch', { name: 'Bag' }));

    expect(switched).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('has no switch for what every market needs', async () => {
    mountRow({ isAlwaysOn: true });

    await screen.findByText('Always on');
    expect(screen.queryByRole('switch')).toBeNull();
  });

  function mountRow(about: object) {
    TestBed.configureTestingModule({
      providers: [provideMarket(), provideRouter([])],
    });
    const switched = vi.fn<(isOn: boolean) => void>();
    const inputs = { name: 'purchase/bag', label: 'Bag', isOn: true, ...about };
    TestBed.createComponent(ModuleRow, {
      bindings: [
        ...Object.entries(inputs).map(([name, value]) =>
          inputBinding(name, () => value),
        ),
        outputBinding('switched', switched),
      ],
    });
    return switched;
  }
});
