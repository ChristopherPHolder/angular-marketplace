import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import {
  LabTestsSeed,
  provideLabTestsFakes,
} from '@marketplace/quality/lab-tests/testing';
import { FailedTestsWidget } from '../failed-tests-widget/failed-tests-widget';

describe(FailedTestsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFailedTests({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(certificateMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFailedTests({ label: 'In a tab' });

    await screen.findAllByText(certificateMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Failed tests' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFailedTests({
      seed: { certificates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No test failed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFailedTests({ seed: { certificates: [] } });

    const words = await screen.findByText('No test failed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFailedTests({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFailedTests();

    expect(
      (await screen.findAllByText(certificateMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountFailedTests({
    seed = {
      certificates: certificateMother.list(4, {
        status: 'rejected',
        expiresAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LabTestsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLabTestsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CertificateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FailedTestsWidget);
    return repository;
  }
});
