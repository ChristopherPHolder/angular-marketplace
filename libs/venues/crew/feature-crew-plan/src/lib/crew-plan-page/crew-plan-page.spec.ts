import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { shiftTitle } from '@marketplace/entities/shift/model';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { CrewSeed, provideCrewFakes } from '@marketplace/venues/crew/testing';
import { CrewPlanPage } from '../crew-plan-page/crew-plan-page';

describe(CrewPlanPage, () => {
  it('shows the newest', async () => {
    openPage({ shifts: [shiftMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          shiftTitle(shiftMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ shifts: shiftMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Nobody yet')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ shifts: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(shiftTitle(shiftMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  function openPage(seed: CrewSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCrewFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ShiftRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CrewPlanPage);
    return fake;
  }
});
