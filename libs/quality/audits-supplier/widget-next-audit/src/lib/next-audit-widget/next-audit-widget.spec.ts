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
import { NextAuditWidget } from '../next-audit-widget/next-audit-widget';

describe(NextAuditWidget, () => {
  it('counts down to the next one', async () => {
    mountNextAudit();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextAudit({ seed: { reports: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No audit is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextAudit({ seed: { reports: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No audit is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextAudit({ seed: { reports: [] } });

    const words = await screen.findByText('No audit is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextAudit({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextAudit({
    seed = {
      reports: [
        reportMother.build({
          id: 'demo:1',
          status: 'draft',
          lastRunAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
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
    TestBed.createComponent(NextAuditWidget);
    return repository;
  }
});
