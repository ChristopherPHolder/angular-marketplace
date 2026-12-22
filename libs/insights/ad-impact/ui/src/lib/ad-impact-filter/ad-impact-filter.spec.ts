import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AdImpactFilter } from '../ad-impact-filter/ad-impact-filter';

describe(AdImpactFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountAdImpactFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountAdImpactFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(AdImpactFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
