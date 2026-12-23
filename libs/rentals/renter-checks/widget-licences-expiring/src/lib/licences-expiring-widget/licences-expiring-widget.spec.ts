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
  RenterChecksSeed,
  provideRenterChecksFakes,
} from '@marketplace/rentals/renter-checks/testing';
import { LicencesExpiringWidget } from '../licences-expiring-widget/licences-expiring-widget';

describe(LicencesExpiringWidget, () => {
  it('counts down to the next one', async () => {
    mountLicencesExpiring();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountLicencesExpiring({
      seed: { certificates: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No licence runs out')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountLicencesExpiring({
      seed: { certificates: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No licence runs out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLicencesExpiring({ seed: { certificates: [] } });

    const words = await screen.findByText('No licence runs out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLicencesExpiring({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLicencesExpiring({
    seed = {
      certificates: [
        certificateMother.build({
          id: 'demo:1',
          status: 'valid',
          expiresAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RenterChecksSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRenterChecksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CertificateRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LicencesExpiringWidget);
    return repository;
  }
});
