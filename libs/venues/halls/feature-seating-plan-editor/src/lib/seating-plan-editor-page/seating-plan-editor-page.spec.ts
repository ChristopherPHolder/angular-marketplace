import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { fireEvent, screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import {
  VenueRepositoryFake,
  venueMother,
} from '@marketplace/entities/venue/testing';
import {
  EMPTY_HALL,
  HallPlan,
  capacityOf,
} from '@marketplace/toolkit/hall-plan';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { SeatingPlanEditorPage } from './seating-plan-editor-page';

const planOf = (id: string): HallPlan =>
  PLAN_TEMPLATES.find((one) => one.id === id)?.plan ?? EMPTY_HALL;

describe(SeatingPlanEditorPage, () => {
  it('starts an empty hall from another one', async () => {
    const { savedPlan } = await openEditor({ plan: EMPTY_HALL });

    await userEvent.click(
      await screen.findByRole('button', { name: /^Dinner/ }),
    );
    await screen.findByRole('button', { name: 'T20' });
    await save();

    await expect.poll(() => capacityOf(savedPlan())).toBe(160);
  });

  it('reshapes a block of rows, and goes back', async () => {
    await openEditor({ plan: planOf('conference') });
    await choose('Hall');
    const rows = await screen.findByLabelText('Rows');

    await userEvent.clear(rows);
    await userEvent.type(rows, '15');
    expect(await numberNamed('Room for')).toBe('360');

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(await numberNamed('Room for')).toBe('336');
  });

  it('counts odd seats on one side of the aisle', async () => {
    const { savedPlan } = await openEditor({ plan: planOf('conference') });
    await choose('Hall');

    await userEvent.selectOptions(
      await screen.findByLabelText('Seats count'),
      'odd',
    );
    await save();

    await expect
      .poll(() => savedPlan().parts[0])
      .toMatchObject({
        rows: expect.arrayContaining([
          expect.objectContaining({ name: '2', step: 2 }),
        ]),
      });
  });

  it('adds a table where people look, ready to be changed', async () => {
    await openEditor({ plan: planOf('club') });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Round table' }),
    );

    await screen.findByRole('button', { name: 'T5', pressed: true });
    const seats = screen.getByLabelText('Seats');
    await userEvent.clear(seats);
    await userEvent.type(seats, '4');
    expect(await numberNamed('Seated')).toBe('28');
  });

  it('puts chosen things in one line', async () => {
    const { savedPlan } = await openEditor({ plan: planOf('banquet') });
    await choose('T1');
    await choose('T7', { shiftKey: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Top edges' }),
    );
    await save();

    await expect.poll(() => savedPlan().parts[6].at.y).toBe(8);
  });

  it('marks seats with the keyboard', async () => {
    const { savedPlan } = await openEditor({ plan: planOf('banquet') });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark seats' }),
    );

    (await screen.findByRole('listbox', { name: 'Seats to mark' })).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(
      await screen.findByRole('button', { name: 'For a wheelchair' }),
    );
    await save();

    await expect
      .poll(() => savedPlan().parts[0])
      .toMatchObject({ marks: [{ seat: 1, mark: 'wheelchair' }] });
  });

  it('never takes a seat away that somebody paid for', async () => {
    await openEditor({
      plan: planOf('banquet'),
      events: [
        venueEventMother.build({
          venueId: 'demo:1',
          status: 'on-sale',
          unavailable: ['T3/5'],
        }),
      ],
    });

    const table = await choose('T3');
    fireEvent.keyDown(table, { key: 'Delete' });

    expect((await screen.findByRole('alert')).textContent).toContain(
      'gone from this plan: T3, seat 5',
    );
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Save' }).disabled,
    ).toBe(true);
  });

  it('shows where two parts stand in each other', async () => {
    await openEditor({ plan: planOf('banquet') });
    await choose('T2');
    const left = await screen.findByLabelText(/^From the left/);

    await userEvent.clear(left);
    await userEvent.type(left, '3.2');
    await choose('T9');
    await userEvent.click(
      await screen.findByRole('button', {
        name: /T2 and T1 stand in each other/,
      }),
    );

    await screen.findByRole('button', { name: 'T2', pressed: true });
  });

  it('says when an area gets too full', async () => {
    await openEditor({ plan: planOf('club') });
    await choose('Dance floor');
    const room = await screen.findByLabelText('Room for');

    await userEvent.clear(room);
    await userEvent.type(room, '600');

    await screen.findByText(/too many to be safe/);
  });

  it('only shows the plan to people who may not change it', async () => {
    await openEditor({
      plan: planOf('club'),
      permissions: ['venues.halls.view'],
    });

    await screen.findByText(/Changing it takes another role/);
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
  });

  it('says so when saving fails, and keeps the changes', async () => {
    await openEditor({ plan: planOf('club') });
    await choose('T1');
    await userEvent.click(await screen.findByRole('button', { name: 'Copy' }));
    TestBed.inject(VenueRepositoryFake).refuse(500);

    await save();

    await screen.findByText(/That didn’t work/);
    expect(screen.getByRole('button', { name: 'T5' })).toBeTruthy();
  });
});

async function openEditor({
  plan,
  ...seed
}: { readonly plan: HallPlan } & VenuesSeed) {
  TestBed.configureTestingModule({
    providers: [
      provideVenuesFakes({
        venues: [venueMother.build({ id: 'demo:1', plan })],
        events: [],
        ...seed,
      }),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
      },
    ],
  });
  TestBed.createComponent(SeatingPlanEditorPage);
  await screen.findByRole('heading', { level: 1 });
  return {
    savedPlan: () => TestBed.inject(VenueRepositoryFake).getVenues()[0].plan,
  };
}

async function choose(name: string, keys: { shiftKey?: boolean } = {}) {
  const board = await screen.findByRole('group', { name: 'Seating plan' });
  const thing = await within(board).findByRole('button', { name });
  fireEvent.pointerDown(thing, { pointerId: 1, button: 0, ...keys });
  fireEvent.pointerUp(thing, { pointerId: 1 });
  return thing;
}

async function save() {
  await userEvent.click(await screen.findByRole('button', { name: 'Save' }));
}

async function numberNamed(name: string) {
  const term = await screen.findByText(name, { selector: 'dt' });
  return term.nextElementSibling?.textContent;
}
