import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { provideJobsFakes } from '@marketplace/repairs/jobs/testing';
import { WorkOnARepairPage } from '../work-on-a-repair-page/work-on-a-repair-page';

describe(WorkOnARepairPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (
            screen.queryByLabelText(
              /^What is wrong(?!\s*\w)/,
            ) as HTMLInputElement | null
          )?.value,
      )
      .toBe(ONE.fault);

    await fillInForm({ 'What is wrong': 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the work' }),
    );

    expect(await screen.findByText('The job is updated.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(RepairRepositoryFake).getRepairs()).toMatchObject([
      { fault: 'Something better' },
    ]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the work' });
    TestBed.inject(RepairRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the work' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = repairMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideJobsFakes({ repairs: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(WorkOnARepairPage);
  }
});
