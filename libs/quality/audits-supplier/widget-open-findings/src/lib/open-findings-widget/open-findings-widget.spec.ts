import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  AuditsSupplierSeed,
  provideAuditsSupplierFakes,
} from '@marketplace/quality/audits-supplier/testing';
import { OpenFindingsWidget } from '../open-findings-widget/open-findings-widget';

describe(OpenFindingsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenFindings({ options: { count: 2 } });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(screen.queryByText(reportMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenFindings({ label: 'In a tab' });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Audit reports in draft' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenFindings({
      seed: { reports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every report is done');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenFindings({ seed: { reports: [] } });

    const words = await screen.findByText('Every report is done');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenFindings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenFindings();

    expect(
      (await screen.findAllByText(reportMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountOpenFindings({
    seed = { reports: reportMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AuditsSupplierSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAuditsSupplierFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OpenFindingsWidget);
    return repository;
  }
});
