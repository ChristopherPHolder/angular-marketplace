import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { PlaceChooser } from './place-chooser';

describe(PlaceChooser, () => {
  it('takes a whole table with one press', async () => {
    const { chosen } = await openChooser('banquet');

    await userEvent.click(screen.getByText('Whole parts'));
    screen.getByRole('listbox', { name: 'Places' }).focus();
    await userEvent.keyboard('{Enter}');

    await screen.findByText('8 chosen');
    expect(chosen()).toHaveLength(8);
  });

  it('counts everybody who fits where people stand', async () => {
    const { chosen } = await openChooser('club');

    chosen.set(['S1']);

    await screen.findByText('280 chosen');
  });

  async function openChooser(template: string) {
    TestBed.configureTestingModule({ providers: [provideVenuesFakes()] });
    const chosen = signal<readonly string[]>([]);
    const plan =
      PLAN_TEMPLATES.find(({ id }) => id === template)?.plan ?? EMPTY_HALL;
    TestBed.createComponent(PlaceChooser, {
      bindings: [
        inputBinding('plan', () => plan),
        inputBinding('label', () => 'Places'),
        twoWayBinding('chosen', chosen),
      ],
    });
    await screen.findByRole('listbox', { name: 'Places' });
    return { chosen };
  }
});
