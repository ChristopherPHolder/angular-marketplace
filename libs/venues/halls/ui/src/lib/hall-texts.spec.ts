import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { HallNumbers } from './hall-numbers/hall-numbers';
import { HallTexts } from './hall-texts';
import { NumberField } from './number-field/number-field';

const planOf = (id: string) => {
  const found = PLAN_TEMPLATES.find((one) => one.id === id);
  if (!found) throw new Error(`There is no ${id}`);
  return found.plan;
};

describe(HallTexts, () => {
  it.each([
    { hall: 'theatre', place: 'A/8/14', name: 'Stalls, row 8, seat 14' },
    { hall: 'theatre', place: 'B/2', name: 'Balcony, row 2' },
    { hall: 'banquet', place: 'T4/3', name: 'T4, seat 3' },
    { hall: 'club', place: 'S1', name: 'Dance floor, room for 280' },
    { hall: 'club', place: 'X/1/1', name: 'X/1/1' },
  ])('calls $place “$name”', ({ hall, place, name }) => {
    TestBed.configureTestingModule({ providers: [provideMarket()] });

    expect(TestBed.inject(HallTexts).nameOf(planOf(hall), place)).toBe(name);
  });
});

describe(HallNumbers, () => {
  it('says how people fit, and warns when nobody thought of wheelchairs', async () => {
    mountNumbers('club');

    expect(await numberNamed('Room for')).toBe('304');
    expect(await numberNamed('Standing')).toBe('280');
    expect(await numberNamed('For wheelchairs')).toBe('0');
    expect(screen.getByText(/Many cities ask for more/)).toBeTruthy();
    expect(screen.queryByText('Never sold')).toBeNull();
  });
});

describe(NumberField, () => {
  it('waits until the number is whole', async () => {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    const seats = signal(20);
    TestBed.createComponent(NumberField, {
      bindings: [
        inputBinding('label', () => 'Seats'),
        inputBinding('min', () => 10),
        twoWayBinding('value', seats),
      ],
    });
    const field = await screen.findByLabelText('Seats');

    await userEvent.clear(field);
    await userEvent.type(field, '1');
    expect(seats()).toBe(20);

    await userEvent.type(field, '2');
    expect(seats()).toBe(12);
  });
});

function mountNumbers(hall: string) {
  TestBed.configureTestingModule({ providers: [provideMarket()] });
  TestBed.createComponent(HallNumbers, {
    bindings: [inputBinding('plan', () => planOf(hall))],
  });
}

async function numberNamed(name: string) {
  const { parentElement } = await screen.findByText(name);
  return within(parentElement as HTMLElement).getByRole('definition')
    .textContent;
}
