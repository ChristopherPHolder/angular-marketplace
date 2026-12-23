import { routes } from './routes';

describe('routes of records/work', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'tasks',
      'tasks/:id',
      'shifts',
      'shifts/:id',
      'time-entries',
      'time-entries/:id',
      'absences',
      'absences/:id',
      'trainings',
      'trainings/:id',
      'jobs',
      'jobs/:id',
      'job-applications',
      'job-applications/:id',
      'courses',
      'courses/:id',
      'course-progresses',
      'course-progresses/:id',
      'projects',
      'projects/:id',
      'documents',
      'documents/:id',
    ]);
  });
});
