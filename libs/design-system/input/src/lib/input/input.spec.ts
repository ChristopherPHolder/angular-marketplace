import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, disabled, form, required } from '@angular/forms/signals';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { InputGroup } from '../input-group/input-group';
import { Input } from './input';

describe(Input, () => {
  it('writes what someone types to the value', async () => {
    const { componentInstance: search } = TestBed.createComponent(Search);
    const field = await screen.findByLabelText('Search');
    await expect.poll(() => (field as HTMLInputElement).value).toBe('kayak');

    await userEvent.type(field, ' red');

    expect(search.words()).toBe('kayak red');
  });

  it('shows a value that changes from outside', async () => {
    const { componentInstance: search } = TestBed.createComponent(Search);
    const field = await screen.findByLabelText<HTMLInputElement>('Search');

    search.words.set('canoe');

    await expect.poll(() => field.value).toBe('canoe');
  });

  it('is marked invalid once a required field is left empty', async () => {
    TestBed.createComponent(Offer);
    const name = await screen.findByLabelText<HTMLInputElement>('Name');
    await expect.poll(() => name.required).toBe(true);

    await userEvent.type(name, 'Kim');
    await expect.poll(() => name.getAttribute('aria-invalid')).toBeNull();
    await userEvent.clear(name);

    await expect.poll(() => name.getAttribute('aria-invalid')).toBe('true');
  });

  it('tells the form when someone leaves the field', async () => {
    const { componentInstance: offer } = TestBed.createComponent(Offer);
    await userEvent.click(await screen.findByLabelText('Name'));

    await userEvent.tab();

    await expect.poll(() => offer.form.name().touched()).toBe(true);
  });

  it('is disabled by the rules of the form', async () => {
    TestBed.createComponent(Offer);

    const code = await screen.findByLabelText<HTMLInputElement>('Code');

    await expect.poll(() => code.disabled).toBe(true);
  });
});

@Component({
  imports: [Input, InputGroup],
  template: `
    <ds-input-group>
      <input dsInput aria-label="Search" [(value)]="words" />
      <button slot="end">Go</button>
    </ds-input-group>
  `,
})
class Search {
  readonly words = signal('kayak');
}

@Component({
  imports: [Input, FormField],
  template: `
    <input dsInput aria-label="Name" [formField]="form.name" />
    <input dsInput aria-label="Code" [formField]="form.code" />
  `,
})
class Offer {
  readonly form = form(signal({ name: '', code: '' }), (path) => {
    required(path.name);
    disabled(path.code);
  });
}
