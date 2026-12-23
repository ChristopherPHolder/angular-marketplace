import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Work and learning: the records of the market.
 * Only for people with `records.work.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.work.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'tasks' },
      {
        path: 'tasks',
        title: 'Tasks',
        resolve: { page: pageLayout('records/work/tasks') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-tasks')).TasksPage,
      },
      {
        path: 'tasks/:id',
        title: 'Task',
        resolve: { page: pageLayout('records/work/task-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-task-record'))
            .TaskRecordPage,
      },
      {
        path: 'shifts',
        title: 'Shifts',
        resolve: { page: pageLayout('records/work/shifts') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-shifts')).ShiftsPage,
      },
      {
        path: 'shifts/:id',
        title: 'Shift',
        resolve: { page: pageLayout('records/work/shift-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-shift-record'))
            .ShiftRecordPage,
      },
      {
        path: 'time-entries',
        title: 'Time entries',
        resolve: { page: pageLayout('records/work/time-entries') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-time-entries'))
            .TimeEntriesPage,
      },
      {
        path: 'time-entries/:id',
        title: 'Time entry',
        resolve: { page: pageLayout('records/work/time-entry-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-time-entry-record'))
            .TimeEntryRecordPage,
      },
      {
        path: 'absences',
        title: 'Absences',
        resolve: { page: pageLayout('records/work/absences') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-absences'))
            .AbsencesPage,
      },
      {
        path: 'absences/:id',
        title: 'Absence',
        resolve: { page: pageLayout('records/work/absence-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-absence-record'))
            .AbsenceRecordPage,
      },
      {
        path: 'trainings',
        title: 'Trainings',
        resolve: { page: pageLayout('records/work/trainings') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-trainings'))
            .TrainingsPage,
      },
      {
        path: 'trainings/:id',
        title: 'Training',
        resolve: { page: pageLayout('records/work/training-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-training-record'))
            .TrainingRecordPage,
      },
      {
        path: 'jobs',
        title: 'Jobs',
        resolve: { page: pageLayout('records/work/jobs') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-jobs')).JobsPage,
      },
      {
        path: 'jobs/:id',
        title: 'Job',
        resolve: { page: pageLayout('records/work/job-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-job-record'))
            .JobRecordPage,
      },
      {
        path: 'job-applications',
        title: 'Applicants',
        resolve: { page: pageLayout('records/work/job-applications') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-job-applications'))
            .JobApplicationsPage,
      },
      {
        path: 'job-applications/:id',
        title: 'Applicant',
        resolve: { page: pageLayout('records/work/job-application-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/work/feature-job-application-record'
            )
          ).JobApplicationRecordPage,
      },
      {
        path: 'courses',
        title: 'Courses',
        resolve: { page: pageLayout('records/work/courses') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-courses'))
            .CoursesPage,
      },
      {
        path: 'courses/:id',
        title: 'Course',
        resolve: { page: pageLayout('records/work/course-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-course-record'))
            .CourseRecordPage,
      },
      {
        path: 'course-progresses',
        title: 'Progress in courses',
        resolve: { page: pageLayout('records/work/course-progresses') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-course-progresses'))
            .CourseProgressesPage,
      },
      {
        path: 'course-progresses/:id',
        title: 'Progress in a course',
        resolve: { page: pageLayout('records/work/course-progress-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/work/feature-course-progress-record'
            )
          ).CourseProgressRecordPage,
      },
      {
        path: 'projects',
        title: 'Projects',
        resolve: { page: pageLayout('records/work/projects') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-projects'))
            .ProjectsPage,
      },
      {
        path: 'projects/:id',
        title: 'Project',
        resolve: { page: pageLayout('records/work/project-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-project-record'))
            .ProjectRecordPage,
      },
      {
        path: 'documents',
        title: 'Documents',
        resolve: { page: pageLayout('records/work/documents') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-documents'))
            .DocumentsPage,
      },
      {
        path: 'documents/:id',
        title: 'Document',
        resolve: { page: pageLayout('records/work/document-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/work/feature-document-record'))
            .DocumentRecordPage,
      },
    ],
  },
];
