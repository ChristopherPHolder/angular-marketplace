import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField, required } from '@angular/forms/signals';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Checkbox } from './checkbox';

describe(Checkbox, () => {
  it('is checked by pressing its label', async () => {
    const { model } = await mountCheckbox();

    await userEvent.click(screen.getByText('I agree'));

    expect(model().agreed).toBe(true);
  });

  it('follows its form', async () => {
    const { model, getBox } = await mountCheckbox();

    model.set({ agreed: true });

    await expect.poll(() => getBox().checked).toBe(true);
  });

  it('says that it is required and still missing', async () => {
    const { fields, getBox } = await mountCheckbox();
    expect(getBox().ariaInvalid).toBe('true');
    expect(fields.agreed().touched()).toBe(false);

    await userEvent.click(getBox());
    await userEvent.tab();

    await expect.poll(() => getBox().ariaInvalid).toBeNull();
    expect(fields.agreed().touched()).toBe(true);
  });

  it('is whole again after a press on a partial one', async () => {
    const { partial, getBox } = await mountCheckbox();
    partial.set(true);
    await expect.poll(() => getBox().indeterminate).toBe(true);

    await userEvent.click(getBox());

    expect(partial()).toBe(false);
    expect(getBox().checked).toBe(true);
  });
});

async function mountCheckbox() {
  const model = signal({ agreed: false });
  const partial = signal(false);
  const fields = TestBed.runInInjectionContext(() =>
    form(model, (path) => required(path.agreed)),
  );

  @Component({
    imports: [Checkbox, FormField],
    template: `<ds-checkbox
      hint="You can change it later"
      [formField]="fields.agreed"
      [(indeterminate)]="partial"
      >I agree</ds-checkbox
    >`,
  })
  class Host {
    protected readonly fields = fields;
    protected readonly partial = partial;
  }

  TestBed.createComponent(Host);
  const getBox = () => screen.getByRole<HTMLInputElement>('checkbox');
  await screen.findByText('You can change it later');

  return { model, partial, fields, getBox };
}
