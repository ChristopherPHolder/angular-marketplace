import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import {
  ShiftsSeed,
  provideShiftsFakes,
} from '@marketplace/staff/shifts/testing';
import { OpenShiftsWidget } from '../open-shifts-widget/open-shifts-widget';

describe(OpenShiftsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenShifts({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(shiftMother.list(4).map((one) => one.work))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenShifts({ label: 'In a tab' });

    await screen.findAllByText(shiftMother.list(1)[0].work);
    expect(screen.queryByRole('heading', { name: 'Open shifts' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenShifts({ seed: { shifts: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every shift has somebody');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenShifts({ seed: { shifts: [] } });

    const words = await screen.findByText('Every shift has somebody');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenShifts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenShifts();

    expect(
      (await screen.findAllByText(shiftMother.list(1)[0].work)).length,
    ).toBeGreaterThan(0);
  });

  function mountOpenShifts({
    seed = {
      shifts: shiftMother.list(4, {
        status: 'open',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ShiftsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShiftsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ShiftRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OpenShiftsWidget);
    return repository;
  }
});
