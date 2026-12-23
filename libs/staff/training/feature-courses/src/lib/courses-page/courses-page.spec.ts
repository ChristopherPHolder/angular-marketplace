import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { trainingTitle } from '@marketplace/entities/training/model';
import {
  TrainingRepositoryFake,
  trainingMother,
} from '@marketplace/entities/training/testing';
import {
  TrainingSeed,
  provideTrainingFakes,
} from '@marketplace/staff/training/testing';
import { CoursesPage } from '../courses-page/courses-page';

describe(CoursesPage, () => {
  it('shows what there is', async () => {
    const trainings = trainingMother.list(3, {});
    await openPage({ trainings });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Courses' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(trainingTitle(trainings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      trainings: [
        trainingMother.build({ id: 'demo:1', title: 'Lantern' }),
        trainingMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ trainings: trainingMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const trainings = trainingMother.list(1, {});
    await openPage({ trainings }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(TrainingRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(trainingTitle(trainings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ trainings: trainingMother.list(2, { status: 'open' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(TrainingRepositoryFake)
          .getTrainings()
          .map(({ status }) => status),
      )
      .toEqual(['booked', 'booked']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = trainingMother.list(2);
    await openPage(
      {
        trainings: [
          { ...first, status: 'open' },
          { ...second, status: 'booked' },
        ],
      },
      '?status=booked',
    );

    expect(
      (await screen.findAllByText(trainingTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(trainingTitle(first))).toEqual([]);
  });

  async function openPage(seed: TrainingSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTrainingFakes(seed),
        provideRouter(
          [{ path: 'page', component: CoursesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(TrainingRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
