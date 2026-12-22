import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { offerTitle } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import {
  OffersSeed,
  provideOffersFakes,
} from '@marketplace/purchase/offers/testing';
import { OfferStatusWidget } from '../offer-status-widget/offer-status-widget';

const offer = offerMother.build({
  id: 'demo:1',
  status: 'open',
  listingName: 'Road bike',
});

describe(OfferStatusWidget, () => {
  it('says how far it is', async () => {
    mountOfferStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Waiting for an answer');
  });

  it('says what happens next', async () => {
    mountOfferStatus();

    expect(
      await screen.findByText('The seller has two days to answer.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountOfferStatus({ seed: { offers: [] } });

    const words = await screen.findByText('You haven’t offered anything yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOfferStatus({ seed: { offers: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('You haven’t offered anything yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOfferStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOfferStatus();

    expect(
      (await screen.findAllByText(offerTitle(offer))).length,
    ).toBeGreaterThan(0);
  });

  function mountOfferStatus({
    seed = { offers: [offer] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: OffersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOffersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OfferRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OfferStatusWidget);
    return repository;
  }
});
