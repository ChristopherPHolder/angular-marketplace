import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReportStatus, reportTitle } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { provideTransparencyFakes } from '@marketplace/trust-safety/transparency/testing';
import { TransparencyReportPage } from '../transparency-report-page/transparency-report-page';

describe(TransparencyReportPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(reportTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(reportTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reportTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish' }),
    );

    await expect
      .poll(() => fake.getReports())
      .toMatchObject([{ status: 'published' }]);
  });

  const ONE = reportMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: ReportStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideTransparencyFakes({ reports: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(ReportRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TransparencyReportPage);
    return fake;
  }
});
