import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ABSENCE_KIND } from '@marketplace/entities/absence/model';
import {
  absenceMother,
  provideAbsenceRepositoryFake,
  AbsenceRepositoryFake,
} from '@marketplace/entities/absence/testing';
import { COURSE_PROGRESS_KIND } from '@marketplace/entities/course-progress/model';
import {
  courseProgressMother,
  provideCourseProgressRepositoryFake,
  CourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { COURSE_KIND } from '@marketplace/entities/course/model';
import {
  courseMother,
  provideCourseRepositoryFake,
  CourseRepositoryFake,
} from '@marketplace/entities/course/testing';
import { DOCUMENT_KIND } from '@marketplace/entities/document/model';
import {
  documentMother,
  provideDocumentRepositoryFake,
  DocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { JOB_APPLICATION_KIND } from '@marketplace/entities/job-application/model';
import {
  jobApplicationMother,
  provideJobApplicationRepositoryFake,
  JobApplicationRepositoryFake,
} from '@marketplace/entities/job-application/testing';
import { JOB_KIND } from '@marketplace/entities/job/model';
import {
  jobMother,
  provideJobRepositoryFake,
  JobRepositoryFake,
} from '@marketplace/entities/job/testing';
import { PROJECT_KIND } from '@marketplace/entities/project/model';
import {
  projectMother,
  provideProjectRepositoryFake,
  ProjectRepositoryFake,
} from '@marketplace/entities/project/testing';
import { SHIFT_KIND } from '@marketplace/entities/shift/model';
import {
  shiftMother,
  provideShiftRepositoryFake,
  ShiftRepositoryFake,
} from '@marketplace/entities/shift/testing';
import { TASK_KIND } from '@marketplace/entities/task/model';
import {
  taskMother,
  provideTaskRepositoryFake,
  TaskRepositoryFake,
} from '@marketplace/entities/task/testing';
import { TIME_ENTRY_KIND } from '@marketplace/entities/time-entry/model';
import {
  timeEntryMother,
  provideTimeEntryRepositoryFake,
  TimeEntryRepositoryFake,
} from '@marketplace/entities/time-entry/testing';
import { TRAINING_KIND } from '@marketplace/entities/training/model';
import {
  trainingMother,
  provideTrainingRepositoryFake,
  TrainingRepositoryFake,
} from '@marketplace/entities/training/testing';
import { screen } from '@testing-library/dom';
import { routes } from './routes';

describe('routes of records/work', () => {
  it('list tasks and open one of them', async () => {
    const one = taskMother.build();
    const harness = await openMarket(provideTaskRepositoryFake());
    TestBed.inject(TaskRepositoryFake).set([one]);

    await harness.navigateByUrl('/tasks');
    expect(
      (await screen.findAllByText(TASK_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/tasks/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: TASK_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list shifts and open one of them', async () => {
    const one = shiftMother.build();
    const harness = await openMarket(provideShiftRepositoryFake());
    TestBed.inject(ShiftRepositoryFake).set([one]);

    await harness.navigateByUrl('/shifts');
    expect(
      (await screen.findAllByText(SHIFT_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/shifts/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: SHIFT_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list time-entries and open one of them', async () => {
    const one = timeEntryMother.build();
    const harness = await openMarket(provideTimeEntryRepositoryFake());
    TestBed.inject(TimeEntryRepositoryFake).set([one]);

    await harness.navigateByUrl('/time-entries');
    expect(
      (await screen.findAllByText(TIME_ENTRY_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/time-entries/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: TIME_ENTRY_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list absences and open one of them', async () => {
    const one = absenceMother.build();
    const harness = await openMarket(provideAbsenceRepositoryFake());
    TestBed.inject(AbsenceRepositoryFake).set([one]);

    await harness.navigateByUrl('/absences');
    expect(
      (await screen.findAllByText(ABSENCE_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/absences/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: ABSENCE_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list trainings and open one of them', async () => {
    const one = trainingMother.build();
    const harness = await openMarket(provideTrainingRepositoryFake());
    TestBed.inject(TrainingRepositoryFake).set([one]);

    await harness.navigateByUrl('/trainings');
    expect(
      (await screen.findAllByText(TRAINING_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/trainings/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: TRAINING_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list jobs and open one of them', async () => {
    const one = jobMother.build();
    const harness = await openMarket(provideJobRepositoryFake());
    TestBed.inject(JobRepositoryFake).set([one]);

    await harness.navigateByUrl('/jobs');
    expect(
      (await screen.findAllByText(JOB_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/jobs/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: JOB_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list job-applications and open one of them', async () => {
    const one = jobApplicationMother.build();
    const harness = await openMarket(provideJobApplicationRepositoryFake());
    TestBed.inject(JobApplicationRepositoryFake).set([one]);

    await harness.navigateByUrl('/job-applications');
    expect(
      (await screen.findAllByText(JOB_APPLICATION_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/job-applications/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: JOB_APPLICATION_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list courses and open one of them', async () => {
    const one = courseMother.build();
    const harness = await openMarket(provideCourseRepositoryFake());
    TestBed.inject(CourseRepositoryFake).set([one]);

    await harness.navigateByUrl('/courses');
    expect(
      (await screen.findAllByText(COURSE_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/courses/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: COURSE_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list course-progresses and open one of them', async () => {
    const one = courseProgressMother.build();
    const harness = await openMarket(provideCourseProgressRepositoryFake());
    TestBed.inject(CourseProgressRepositoryFake).set([one]);

    await harness.navigateByUrl('/course-progresses');
    expect(
      (await screen.findAllByText(COURSE_PROGRESS_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/course-progresses/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: COURSE_PROGRESS_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list projects and open one of them', async () => {
    const one = projectMother.build();
    const harness = await openMarket(provideProjectRepositoryFake());
    TestBed.inject(ProjectRepositoryFake).set([one]);

    await harness.navigateByUrl('/projects');
    expect(
      (await screen.findAllByText(PROJECT_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/projects/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: PROJECT_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list documents and open one of them', async () => {
    const one = documentMother.build();
    const harness = await openMarket(provideDocumentRepositoryFake());
    TestBed.inject(DocumentRepositoryFake).set([one]);

    await harness.navigateByUrl('/documents');
    expect(
      (await screen.findAllByText(DOCUMENT_KIND.titleOf(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/documents/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: DOCUMENT_KIND.titleOf(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake('records.work.view', 'records.work.manage'),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
