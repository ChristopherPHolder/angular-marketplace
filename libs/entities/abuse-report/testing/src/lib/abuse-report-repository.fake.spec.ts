import { TestBed } from '@angular/core/testing';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import { readAbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  provideAbuseReportRepositoryFake,
} from './abuse-report-repository.fake';
import { abuseReportMother } from './abuse-report.mother';

describe(AbuseReportRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createAbuseReportRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createAbuseReportRepositoryFake();

    const created = await repository.create(abuseReportMother.build());

    expect(fake.getAbuseReports()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createAbuseReportRepositoryFake();
    fake.setAbuseReports([abuseReportMother.build({ status: 'open' })]);

    await expect(
      repository.change('demo:1', { status: 'action-taken' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'investigating' }),
    ).toMatchObject({ status: 'investigating' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createAbuseReportRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createAbuseReportRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('abuseReportMother', () => {
  it('makes complete ones that all differ', () => {
    const all = abuseReportMother.list(12);

    expect(all.map(readAbuseReport)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createAbuseReportRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideAbuseReportRepositoryFake()],
  });
  const fake = TestBed.inject(AbuseReportRepositoryFake);
  fake.setAbuseReports(abuseReportMother.list(5));
  return { fake, repository: TestBed.inject(AbuseReportRepository) };
}
