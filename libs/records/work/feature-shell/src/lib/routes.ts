import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Work and learning: the records of the market.
 * Only for people with `records.work.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'work',
  entries: [
    {
      kind: 'task',
      path: 'tasks',
      page: 'task-record',
      label: 'Task',
      labelMany: 'Tasks',
    },
    {
      kind: 'shift',
      path: 'shifts',
      page: 'shift-record',
      label: 'Shift',
      labelMany: 'Shifts',
    },
    {
      kind: 'time-entry',
      path: 'time-entries',
      page: 'time-entry-record',
      label: 'Time entry',
      labelMany: 'Time entries',
    },
    {
      kind: 'absence',
      path: 'absences',
      page: 'absence-record',
      label: 'Absence',
      labelMany: 'Absences',
    },
    {
      kind: 'training',
      path: 'trainings',
      page: 'training-record',
      label: 'Training',
      labelMany: 'Trainings',
    },
    {
      kind: 'job',
      path: 'jobs',
      page: 'job-record',
      label: 'Job',
      labelMany: 'Jobs',
    },
    {
      kind: 'job-application',
      path: 'job-applications',
      page: 'job-application-record',
      label: 'Applicant',
      labelMany: 'Applicants',
    },
    {
      kind: 'course',
      path: 'courses',
      page: 'course-record',
      label: 'Course',
      labelMany: 'Courses',
    },
    {
      kind: 'course-progress',
      path: 'course-progresses',
      page: 'course-progress-record',
      label: 'Progress in a course',
      labelMany: 'Progress in courses',
    },
    {
      kind: 'project',
      path: 'projects',
      page: 'project-record',
      label: 'Project',
      labelMany: 'Projects',
    },
    {
      kind: 'document',
      path: 'documents',
      page: 'document-record',
      label: 'Document',
      labelMany: 'Documents',
    },
  ],
});
