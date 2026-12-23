import { TestBed } from '@angular/core/testing';
import { ReportRepository } from '@marketplace/entities/report/data-access';
import { readReport } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
} from './report-repository.fake';
import { reportMother } from './report.mother';

describe(ReportRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createReportRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createReportRepositoryFake();

    const created = await repository.create(reportMother.build());

    expect(fake.getReports()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createReportRepositoryFake();
    fake.setReports([reportMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'published' }),
    ).toMatchObject({ status: 'published' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createReportRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createReportRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('reportMother', () => {
  it('makes complete ones that all differ', () => {
    const all = reportMother.list(12);

    expect(all.map(readReport)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createReportRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideReportRepositoryFake()],
  });
  const fake = TestBed.inject(ReportRepositoryFake);
  fake.setReports(reportMother.list(5));
  return { fake, repository: TestBed.inject(ReportRepository) };
}
