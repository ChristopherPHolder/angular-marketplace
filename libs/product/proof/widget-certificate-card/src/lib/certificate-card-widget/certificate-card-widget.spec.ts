import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  ProofSeed,
  provideProofFakes,
} from '@marketplace/product/proof/testing';
import { CertificateCardWidget } from '../certificate-card-widget/certificate-card-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    certificates: [
      'Certificate of origin | Made where the maker says | Orrin Chamber | 2026-01-12',
      'Material test | The wood is solid oak | Northford Lab | 2025-11-03',
    ],
  },
});

describe(CertificateCardWidget, () => {
  it('names everything that was checked', async () => {
    mountCertificateCard();

    expect(await screen.findAllByRole('listitem')).toHaveLength(2);
  });

  it('explains what a promise means', async () => {
    mountCertificateCard();

    expect(await screen.findByText('Made where the maker says')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountCertificateCard({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('There is no certificate');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCertificateCard({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is no certificate');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountCertificateCard({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCertificateCard({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCertificateCard();

    expect(
      (await screen.findAllByText('Certificate of origin')).length,
    ).toBeGreaterThan(0);
  });

  function mountCertificateCard({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProofSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideProofFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CertificateCardWidget);
    return repository;
  }
});
