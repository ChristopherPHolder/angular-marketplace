import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TradeAgreementsSeed,
  provideTradeAgreementsFakes,
} from '@marketplace/cross-border/trade-agreements/testing';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { ExpiringProofsWidget } from '../expiring-proofs-widget/expiring-proofs-widget';

describe(ExpiringProofsWidget, () => {
  it('counts down to the next one', async () => {
    mountExpiringProofs();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountExpiringProofs({
      seed: { documents: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No proof expires')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountExpiringProofs({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No proof expires');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpiringProofs({ seed: { documents: [] } });

    const words = await screen.findByText('No proof expires');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpiringProofs({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountExpiringProofs({
    seed = {
      documents: [
        documentMother.build({
          id: 'demo:1',
          status: 'final',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TradeAgreementsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTradeAgreementsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExpiringProofsWidget);
    return repository;
  }
});
