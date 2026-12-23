import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { reportTitle } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  PackagingFootprintSeed,
  providePackagingFootprintFakes,
} from '@marketplace/sustainability/packaging-footprint/testing';
import { PackagingMaterialsPage } from '../packaging-materials-page/packaging-materials-page';

describe(PackagingMaterialsPage, () => {
  it('shows what there is', async () => {
    const reports = reportMother.list(3, {});
    await openPage({ reports });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Packaging materials',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(reportTitle(reports[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      reports: [
        reportMother.build({ id: 'demo:1', title: 'Lantern' }),
        reportMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ reports: reportMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const reports = reportMother.list(1, {});
    await openPage({ reports }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ReportRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reportTitle(reports[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ reports: reportMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ReportRepositoryFake)
          .getReports()
          .map(({ status }) => status),
      )
      .toEqual(['published', 'published']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = reportMother.list(2);
    await openPage(
      {
        reports: [
          { ...first, status: 'draft' },
          { ...second, status: 'published' },
        ],
      },
      '?status=published',
    );

    expect(
      (await screen.findAllByText(reportTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(reportTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: PackagingFootprintSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePackagingFootprintFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PackagingMaterialsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ReportRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
