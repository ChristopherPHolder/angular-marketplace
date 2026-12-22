import { Binding, Type, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { AttributeForm } from './attribute-form/attribute-form';
import { CardAttributes } from './card-attributes/card-attributes';
import { ComparisonTable } from './comparison-table/comparison-table';
import { Specifications } from './specifications/specifications';

describe(Specifications, () => {
  it('lists what is known under its group', async () => {
    mount(Specifications, [
      inputBinding('values', () =>
        createApartmentValues({ balcony: undefined, rent: undefined }),
      ),
    ]);

    await expect
      .poll(() => readAll('term'))
      .toEqual(['Rooms', 'Floor area', 'Heating']);
    expect(readAll('definition')).toEqual(['3', '82 m²', 'Gas']);
    expect(readAll('heading')).toEqual(['Energy']);
  });
});

describe(CardAttributes, () => {
  it('shows the facts the market chose', async () => {
    mount(CardAttributes, [
      inputBinding('values', () => createApartmentValues()),
      inputBinding('limit', () => 2),
    ]);

    await expect
      .poll(() => readAll('listitem'))
      .toEqual(['Rooms:3', 'Floor area:82 m²']);
  });
});

describe(ComparisonTable, () => {
  it('hides what is the same when asked to', async () => {
    mount(ComparisonTable, [
      inputBinding('listings', () => [
        { id: '1', title: 'Loft', values: createApartmentValues() },
        {
          id: '2',
          title: 'Attic',
          values: createApartmentValues({ rooms: 1 }),
        },
      ]),
    ]);
    await expect.poll(() => readAll('rowheader')).toContain('Heating');

    await userEvent.click(screen.getByLabelText('Only show differences'));

    await expect.poll(() => readAll('rowheader')).toEqual(['Rooms']);
  });
});

describe(AttributeForm, () => {
  it('asks for what a listing of this type needs', async () => {
    const submitted = vi.fn();
    mount(AttributeForm, [
      inputBinding('submitLabel', () => 'Next'),
      outputBinding('submitted', submitted),
    ]);

    await userEvent.type(await screen.findByLabelText('Rooms'), '2');
    await userEvent.click(screen.getByLabelText('Heat pump'));
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect
      .poll(() => submitted.mock.lastCall)
      .toEqual([expect.objectContaining({ rooms: 2, heating: 'Heat pump' })]);
  });
});

function mount(component: Type<unknown>, bindings: Binding[]) {
  TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
  TestBed.createComponent(component, {
    bindings: [inputBinding('type', () => apartment), ...bindings],
  });
}

function readAll(role: string) {
  return screen.queryAllByRole(role).map((one) => one.textContent.trim());
}
