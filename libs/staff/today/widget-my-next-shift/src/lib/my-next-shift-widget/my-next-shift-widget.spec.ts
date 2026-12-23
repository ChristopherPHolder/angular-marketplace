import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { TodaySeed, provideTodayFakes } from '@marketplace/staff/today/testing';
import { MyNextShiftWidget } from '../my-next-shift-widget/my-next-shift-widget';

describe(MyNextShiftWidget, () => {
  it('counts down to the next one', async () => {
    mountMyNextShift();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountMyNextShift({ seed: { shifts: [] }, options: { whenEmpty: 'say' } });

    expect(
      await screen.findByText('You have no shift coming up'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountMyNextShift({ seed: { shifts: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('You have no shift coming up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyNextShift({ seed: { shifts: [] } });

    const words = await screen.findByText('You have no shift coming up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyNextShift({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMyNextShift({
    seed = {
      shifts: [
        shiftMother.build({
          id: 'demo:1',
          userId: 'demo:1',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ShiftRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyNextShiftWidget);
    return repository;
  }
});
