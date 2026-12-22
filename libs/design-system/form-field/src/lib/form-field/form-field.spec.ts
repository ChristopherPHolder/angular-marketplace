import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FormField } from './form-field';

describe(FormField, () => {
  it('names the control inside', async () => {
    TestBed.createComponent(SellForm);

    const price = await screen.findByRole('textbox', { name: 'Price' });

    await userEvent.click(screen.getByText('Price'));
    expect(price.ownerDocument.activeElement).toBe(price);
  });

  it('describes the control with the help', async () => {
    TestBed.createComponent(SellForm);

    const price = await screen.findByRole('textbox', { name: 'Price' });

    await expect
      .poll(() => getDescription(price))
      .toEqual(['Including shipping']);
  });

  it('says what is wrong until it is solved', async () => {
    const { componentInstance: form } = TestBed.createComponent(SellForm);
    const price = await screen.findByRole('textbox', { name: 'Price' });

    form.error.set('Enter a price');

    await expect
      .poll(() => getDescription(price))
      .toEqual(['Enter a price', 'Including shipping']);
    expect(price.getAttribute('aria-invalid')).toBe('true');

    form.error.set(undefined);

    await expect.poll(() => price.hasAttribute('aria-invalid')).toBe(false);
  });

  it('keeps the id a control already has', async () => {
    TestBed.createComponent(SellForm);

    const city = await screen.findByRole('textbox', { name: 'City' });

    expect(city.id).toBe('city');
  });

  it('names a group of controls', async () => {
    TestBed.createComponent(SellForm);

    expect(
      await screen.findByRole('radiogroup', { name: 'Condition' }),
    ).toBeTruthy();
  });
});

/** The texts a screen reader reads after the name. */
function getDescription(control: Element) {
  return control
    .getAttribute('aria-describedby')
    ?.split(' ')
    .map((id) => control.ownerDocument.getElementById(id)?.textContent);
}

@Component({
  imports: [FormField],
  template: `
    <ds-form-field label="Price" help="Including shipping" [error]="error()">
      <input />
    </ds-form-field>
    <ds-form-field label="City"><input id="city" /></ds-form-field>
    <ds-form-field label="Condition">
      <div role="radiogroup"><input type="radio" aria-label="New" /></div>
    </ds-form-field>
  `,
})
class SellForm {
  readonly error = signal<string | undefined>(undefined);
}
