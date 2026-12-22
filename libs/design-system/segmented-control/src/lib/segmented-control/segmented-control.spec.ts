import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form } from '@angular/forms/signals';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SegmentedOption } from '../segmented-option/segmented-option';
import { SegmentedControl } from './segmented-control';

describe(SegmentedControl, () => {
  it('switches to the option that was clicked', async () => {
    const { getChecked, view } = mountViewSwitch();
    await expect.poll(getChecked).toEqual(['list']);

    await userEvent.click(screen.getByText('Map'));

    await expect.poll(getChecked).toEqual(['map']);
    expect(view()).toBe('map');
  });

  it('switches with the arrow keys and skips what is disabled', async () => {
    const { view } = mountViewSwitch();
    await screen.findByRole('radiogroup', { name: 'View' });

    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');

    expect(view()).toBe('grid');
  });

  it('names an option that shows just an icon', async () => {
    mountViewSwitch();

    expect(await screen.findByRole('radio', { name: 'Grid' })).toBeTruthy();
  });

  it('follows a value that changes elsewhere', async () => {
    const { getChecked, view } = mountViewSwitch();
    await expect.poll(getChecked).toEqual(['list']);

    view.set('grid');

    await expect.poll(getChecked).toEqual(['grid']);
  });
});

function mountViewSwitch() {
  const { componentInstance } = TestBed.createComponent(ViewSwitch);

  return {
    view: componentInstance.view,
    getChecked: () =>
      screen
        .queryAllByRole<HTMLInputElement>('radio', { checked: true })
        .map((option) => option.value),
  };
}

@Component({
  imports: [FormField, SegmentedControl, SegmentedOption],
  template: `
    <ds-segmented-control label="View" [formField]="form">
      <ds-segmented-option value="list">List</ds-segmented-option>
      <ds-segmented-option value="map">Map</ds-segmented-option>
      <ds-segmented-option value="street" disabled>Street</ds-segmented-option>
      <ds-segmented-option value="grid" label="Grid">▦</ds-segmented-option>
    </ds-segmented-control>
  `,
})
class ViewSwitch {
  readonly view = signal('list');
  readonly form = form(this.view);
}
