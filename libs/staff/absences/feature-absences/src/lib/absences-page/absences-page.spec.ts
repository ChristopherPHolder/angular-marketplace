import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { absenceTitle } from '@marketplace/entities/absence/model';
import {
  AbsenceRepositoryFake,
  absenceMother,
} from '@marketplace/entities/absence/testing';
import {
  AbsencesSeed,
  provideAbsencesFakes,
} from '@marketplace/staff/absences/testing';
import { AbsencesPage } from '../absences-page/absences-page';

describe(AbsencesPage, () => {
  it('shows what there is', async () => {
    const absences = absenceMother.list(3, {});
    await openPage({ absences });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Absences' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(absenceTitle(absences[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      absences: [
        absenceMother.build({ id: 'demo:1', summary: 'Lantern' }),
        absenceMother.build({ id: 'demo:2', summary: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ absences: absenceMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const absences = absenceMother.list(1, {});
    await openPage({ absences }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(AbsenceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(absenceTitle(absences[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ absences: absenceMother.list(2, { status: 'asked' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(AbsenceRepositoryFake)
          .getAbsences()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = absenceMother.list(2);
    await openPage(
      {
        absences: [
          { ...first, status: 'asked' },
          { ...second, status: 'approved' },
        ],
      },
      '?status=approved',
    );

    expect(
      (await screen.findAllByText(absenceTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(absenceTitle(first))).toEqual([]);
  });

  async function openPage(seed: AbsencesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAbsencesFakes(seed),
        provideRouter(
          [{ path: 'page', component: AbsencesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(AbsenceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
