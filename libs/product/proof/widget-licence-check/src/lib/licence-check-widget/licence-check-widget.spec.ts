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
import { LicenceCheckWidget } from '../licence-check-widget/licence-check-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'licence-facts': [
      'Licence needed to use it | No',
      'Seller holds a trade licence | Yes',
      'Number checked | 11 February 2026',
    ],
  },
});

describe(LicenceCheckWidget, () => {
  it('names every fact', async () => {
    mountLicenceCheck();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountLicenceCheck({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'The seller hasn’t said anything about this yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLicenceCheck({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The seller hasn’t said anything about this yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountLicenceCheck({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLicenceCheck({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLicenceCheck();

    expect(
      (await screen.findAllByText('Licence needed to use it')).length,
    ).toBeGreaterThan(0);
  });

  function mountLicenceCheck({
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
    TestBed.createComponent(LicenceCheckWidget);
    return repository;
  }
});
