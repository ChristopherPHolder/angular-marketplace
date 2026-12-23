import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  ChargebacksSeed,
  provideChargebacksFakes,
} from '@marketplace/treasury/chargebacks/testing';
import { RespondByWidget } from '../respond-by-widget/respond-by-widget';

describe(RespondByWidget, () => {
  it('counts down to the next one', async () => {
    mountRespondBy();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountRespondBy({ seed: { claims: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No answer is due')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountRespondBy({ seed: { claims: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No answer is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRespondBy({ seed: { claims: [] } });

    const words = await screen.findByText('No answer is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRespondBy({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRespondBy({
    seed = {
      claims: [
        claimMother.build({
          id: 'demo:1',
          status: 'open',
          answerBy: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ChargebacksSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideChargebacksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RespondByWidget);
    return repository;
  }
});
