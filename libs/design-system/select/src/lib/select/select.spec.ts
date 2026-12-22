import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form, required } from '@angular/forms/signals';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Select, type SelectOption } from './select';

describe(Select, () => {
  it('writes the picked option to the form', async () => {
    const { getSelect, size } = mountSizeForm('');
    await screen.findByRole('option', { name: 'Large' });

    await userEvent.selectOptions(await getSelect(), 'l');

    expect(size()).toBe('l');
  });

  it('shows a value whose option arrives later', async () => {
    const { getSelect, options } = mountSizeForm('xl');
    const select = await getSelect();
    await expect.poll(() => select.value).toBe('');

    options.set([{ value: 'xl', label: 'Extra large' }]);

    await expect.poll(() => select.value).toBe('xl');
  });

  it('looks wrong only after it was left empty', async () => {
    const { getSelect } = mountSizeForm('');
    const select = await getSelect();
    await expect.poll(() => select.required).toBe(true);
    expect(select.ariaInvalid).toBeNull();

    await userEvent.click(select);
    await userEvent.tab();

    await expect.poll(() => select.ariaInvalid).toBe('true');
  });

  it('takes option elements as content', async () => {
    TestBed.createComponent(SortHost);

    const select = await screen.findByRole<HTMLSelectElement>('combobox');

    await expect.poll(() => select.value).toBe('newest');
  });
});

function mountSizeForm(initialSize: string) {
  const { componentInstance } = TestBed.createComponent(SizeForm);
  componentInstance.size.set(initialSize);

  return {
    size: componentInstance.size,
    options: componentInstance.options,
    getSelect: () =>
      screen.findByRole<HTMLSelectElement>('combobox', { name: 'Size' }),
  };
}

@Component({
  imports: [FormField, Select],
  template: `
    <select
      dsSelect
      aria-label="Size"
      placeholder="Pick a size"
      [options]="options()"
      [formField]="form"
    ></select>
  `,
})
class SizeForm {
  readonly size = signal('');
  readonly options = signal<readonly SelectOption[]>([
    { value: 's', label: 'Small' },
    { value: 'l', label: 'Large' },
  ]);
  readonly form = form(this.size, (size) => required(size));
}

@Component({
  imports: [Select],
  template: `
    <select dsSelect aria-label="Sort by" [(value)]="order">
      <option value="price">Price</option>
      <option value="newest">Newest</option>
    </select>
  `,
})
class SortHost {
  readonly order = signal('newest');
}
