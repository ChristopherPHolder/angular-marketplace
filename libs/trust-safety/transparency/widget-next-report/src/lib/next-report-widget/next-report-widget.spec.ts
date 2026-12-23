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
  TransparencySeed,
  provideTransparencyFakes,
} from '@marketplace/trust-safety/transparency/testing';
import { NextReportWidget } from '../next-report-widget/next-report-widget';

describe(NextReportWidget, () => {
  it('counts down to the next one', async () => {
    mountNextReport();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextReport({ seed: { reports: [] }, options: { whenEmpty: 'say' } });

    expect(
      await screen.findByText('No report is being written'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountNextReport({ seed: { reports: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No report is being written');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextReport({ seed: { reports: [] } });

    const words = await screen.findByText('No report is being written');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextReport({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextReport({
    seed = {
      reports: [
        reportMother.build({ id: 'demo:1', lastRunAt: '2030-05-04T10:00:00Z' }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TransparencySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTransparencyFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextReportWidget);
    return repository;
  }
});
