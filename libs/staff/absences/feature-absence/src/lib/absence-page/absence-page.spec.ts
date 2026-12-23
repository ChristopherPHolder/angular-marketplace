import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  AbsenceStatus,
  absenceTitle,
} from '@marketplace/entities/absence/model';
import {
  AbsenceRepositoryFake,
  absenceMother,
} from '@marketplace/entities/absence/testing';
import { provideAbsencesFakes } from '@marketplace/staff/absences/testing';
import { AbsencePage } from '../absence-page/absence-page';

describe(AbsencePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(absenceTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(absenceTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(absenceTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'asked' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
    );

    await expect
      .poll(() => fake.getAbsences())
      .toMatchObject([{ status: 'approved' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('First day')).length).toBeGreaterThan(0);
  });

  const ONE = absenceMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: AbsenceStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideAbsencesFakes({ absences: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(AbsenceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AbsencePage);
    return fake;
  }
});
