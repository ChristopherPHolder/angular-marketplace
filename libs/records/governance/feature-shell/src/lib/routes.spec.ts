import { routes } from './routes';

describe('routes of records/governance', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'abuse-reports',
      'abuse-reports/:id',
      'cases',
      'cases/:id',
      'approval-rules',
      'approval-rules/:id',
      'business-rules',
      'business-rules/:id',
      'policies',
      'policies/:id',
      'certificates',
      'certificates/:id',
      'incidents',
      'incidents/:id',
      'forms',
      'forms/:id',
      'form-answers',
      'form-answers/:id',
    ]);
  });
});
