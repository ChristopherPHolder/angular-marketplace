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
import { ExpertOpinionWidget } from '../expert-opinion-widget/expert-opinion-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'expert-opinions': [
      'Orrin Test House | Solid, with a weak hinge | 8',
      'A restorer | Original parts throughout | 9',
    ],
  },
});

describe(ExpertOpinionWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountExpertOpinion();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(3);
  });

  it('disappears when there is nothing to show', async () => {
    mountExpertOpinion({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('No expert has looked at it');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpertOpinion({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No expert has looked at it');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountExpertOpinion({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpertOpinion({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExpertOpinion();

    expect(
      (await screen.findAllByText('Orrin Test House')).length,
    ).toBeGreaterThan(0);
  });

  function mountExpertOpinion({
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
    TestBed.createComponent(ExpertOpinionWidget);
    return repository;
  }
});
