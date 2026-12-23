import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { repairTitle } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/repairs/today/testing';
import { WorkshopTodayPage } from '../workshop-today-page/workshop-today-page';

describe(WorkshopTodayPage, () => {
  it('shows the newest', async () => {
    openPage({ repairs: [repairMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          repairTitle(repairMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ repairs: repairMother.list(3, { status: 'received' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Received')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ repairs: [] });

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
      (await screen.findAllByText(repairTitle(repairMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Promised dates' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: TodaySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideTodayFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(RepairRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(WorkshopTodayPage);
    return fake;
  }
});
