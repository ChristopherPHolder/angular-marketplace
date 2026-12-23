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
import { ApprovalMarksWidget } from '../approval-marks-widget/approval-marks-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'approval-marks': [
      'CE',
      'GS tested safety',
      'Low emissions',
      'Recycled packaging',
    ],
  },
});

describe(ApprovalMarksWidget, () => {
  it('names them all', async () => {
    mountApprovalMarks();

    const all = await screen.findByRole('group', { name: 'Approval marks' });
    expect(all.querySelectorAll('ds-chip')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountApprovalMarks({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('No marks are named');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountApprovalMarks({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No marks are named');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountApprovalMarks({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountApprovalMarks({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountApprovalMarks();

    expect((await screen.findAllByText('CE')).length).toBeGreaterThan(0);
  });

  function mountApprovalMarks({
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
    TestBed.createComponent(ApprovalMarksWidget);
    return repository;
  }
});
