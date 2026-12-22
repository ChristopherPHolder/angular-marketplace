import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ForecastsFilter } from '../forecasts-filter/forecasts-filter';

describe(ForecastsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountForecastsFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountForecastsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(ForecastsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
