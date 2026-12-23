import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  HANDOVER_API,
  RentalSeed,
  provideRentalFakes,
} from '@marketplace/services/rentals/testing';
import { RentalHandoverPage } from './rental-handover-page';

const PICKED_UP = {
  pickUp: { at: '2026-03-10T14:00:00Z', marks: [], pictures: 2 },
};

describe(RentalHandoverPage, () => {
  it('signs what both saw, and goes on with the way back', async () => {
    const api = await openHandover('2026-03-10');
    api.onPost(HANDOVER_API, PICKED_UP);

    await userEvent.click(
      await screen.findByRole('button', { name: 'We both saw this' }),
    );

    expect(
      await screen.findByRole('button', { name: 'It is back' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { moment: 'pickUp', marks: [], pictures: 0 } },
    ]);
  });

  it('waits for the first day', async () => {
    await openHandover('2026-03-08');

    expect(
      await screen.findByText('You do this together on the first day.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByRole('button', { name: 'We both saw this' }),
    ).toBeNull();
  });

  it('says what comes back of the deposit, and why not all of it', async () => {
    await openHandover('2026-03-14', {
      handover: {
        ...PICKED_UP,
        giveBack: {
          at: '2026-03-13T12:00:00Z',
          marks: [{ point: 'Clean', note: 'Sand everywhere' }],
          pictures: 1,
        },
      },
    });

    // A quarter of 200 stays with the owner.
    const back = await screen.findByText('You get back');
    expect(back.nextElementSibling?.textContent).toContain('€150');
    expect(screen.getByText('New marks (1)')).toBeInstanceOf(HTMLElement);
  });

  async function openHandover(now: string, seed: RentalSeed = {}) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse(now) });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideRentalFakes(seed),
        provideRouter([
          { path: 'rental-handover/:id', component: RentalHandoverPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/rental-handover/demo:3');
    return TestBed.inject(ApiClientFake);
  }
});
