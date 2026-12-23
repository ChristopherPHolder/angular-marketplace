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
  CertificatesOfCoverSeed,
  provideCertificatesOfCoverFakes,
} from '@marketplace/insurance/certificates-of-cover/testing';
import { VerificationChecksWidget } from '../verification-checks-widget/verification-checks-widget';

describe(VerificationChecksWidget, () => {
  it('names the groups and what they come to', async () => {
    mountVerificationChecks();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountVerificationChecks({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountVerificationChecks({
      seed: { certificates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No certificates yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVerificationChecks({ seed: { certificates: [] } });

    const words = await screen.findByText('No certificates yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVerificationChecks({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountVerificationChecks({
    seed = { certificates: certificateMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CertificatesOfCoverSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCertificatesOfCoverFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CertificateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VerificationChecksWidget);
    return repository;
  }
});
