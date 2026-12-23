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
import { Goal } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { provideQuotasFakes } from '@marketplace/quoting/quotas/testing';
import { AdjustAQuotaPage } from '../adjust-a-quota-page/adjust-a-quota-page';

describe(AdjustAQuotaPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (screen.queryByLabelText(/^Goal(?!\s*\w)/) as HTMLInputElement | null)
            ?.value,
      )
      .toBe(ONE.title);

    await fillInForm({ Goal: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the change' }),
    );

    expect(await screen.findByText('The new target applies.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(GoalRepositoryFake).getGoals()).toMatchObject([
      { title: 'Something better' },
    ]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the change' });
    TestBed.inject(GoalRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the change' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = goalMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideQuotasFakes({ goals: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(AdjustAQuotaPage);
  }
});
