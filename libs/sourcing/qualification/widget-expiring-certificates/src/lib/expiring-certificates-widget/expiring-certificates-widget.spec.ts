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
  QualificationSeed,
  provideQualificationFakes,
} from '@marketplace/sourcing/qualification/testing';
import { ExpiringCertificatesWidget } from '../expiring-certificates-widget/expiring-certificates-widget';

describe(ExpiringCertificatesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountExpiringCertificates({ options: { count: 2 } });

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
    mountExpiringCertificates({ label: 'In a tab' });

    await screen.findAllByText(certificateMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Certificates that expire' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountExpiringCertificates({
      seed: { certificates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No certificate expires soon');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpiringCertificates({ seed: { certificates: [] } });

    const words = await screen.findByText('No certificate expires soon');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpiringCertificates({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExpiringCertificates();

    expect(
      (await screen.findAllByText(certificateMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountExpiringCertificates({
    seed = {
      certificates: certificateMother.list(4, {
        status: 'valid',
        expiresAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: QualificationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQualificationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CertificateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExpiringCertificatesWidget);
    return repository;
  }
});
