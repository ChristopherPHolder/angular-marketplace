import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { shiftTitle } from '@marketplace/entities/shift/model';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { SwapsSeed, provideSwapsFakes } from '@marketplace/staff/swaps/testing';
import { ShiftsToSwapPage } from '../shifts-to-swap-page/shifts-to-swap-page';

describe(ShiftsToSwapPage, () => {
  it('shows what there is', async () => {
    const shifts = shiftMother.list(3, { status: 'offered' });
    await openPage({ shifts });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Shifts to swap' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(shiftTitle(shifts[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      shifts: [
        shiftMother.build({ id: 'demo:1', work: 'Lantern', status: 'offered' }),
        shiftMother.build({ id: 'demo:2', work: 'Compass', status: 'offered' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { shifts: shiftMother.list(2, { status: 'offered' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const shifts = shiftMother.list(1, { status: 'offered' });
    await openPage({ shifts }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ShiftRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(shiftTitle(shifts[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ shifts: shiftMother.list(2, { status: 'offered' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ShiftRepositoryFake)
          .getShifts()
          .map(({ status }) => status),
      )
      .toEqual(['confirmed', 'confirmed']);
  });

  async function openPage(seed: SwapsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSwapsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ShiftsToSwapPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ShiftRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
