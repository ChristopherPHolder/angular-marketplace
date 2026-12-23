import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { provideReturnsReceivedFakes } from '@marketplace/selling/returns-received/testing';
import { ReturnAnswer } from '@marketplace/selling/returns-received/util';
import { ReturnDecisionPage } from './return-decision-page';

const claim = claimMother.build({
  id: 'demo:1',
  status: 'open',
  subject: 'Broken lamp',
  reason: 'changed-mind',
  wish: 'refund',
  openedByName: 'Ada Field',
  amount: { amount: 80, currency: 'EUR' },
  decision: undefined,
  evidence: [],
});
const DECISION = 'markets/wheels/areas/selling/returns/demo%3A1/decision';

describe(ReturnDecisionPage, () => {
  it('gives a part of the money back, in words somebody can read', async () => {
    const { sent } = openPage();
    await choose(/Give a part back/);
    await userEvent.click(screen.getByRole('button', { name: '25%' }));

    await send();

    expect(await screen.findByText('This is what they read')).toBeInstanceOf(
      HTMLElement,
    );
    expect(sent()).toMatchObject({
      kind: 'partial-refund',
      amount: 20,
      words: expect.stringContaining('Hello Ada'),
    });
  });

  it('never says no without a reason', async () => {
    const { sent } = openPage();
    await choose(/Say no/);

    await send();

    expect(
      await screen.findByText('Finish the sentence with your reason'),
    ).toBeInstanceOf(HTMLElement);
    expect(sent()).toBeUndefined();
  });

  it('puts what came back on the shelf again', async () => {
    const { sent } = openPage();
    await choose(/Give the money back/);
    const [box] = await screen.findAllByRole('checkbox');
    await userEvent.click(box);

    await send();

    await expect.poll(() => sent()?.backInStock).toHaveLength(1);
  });

  it('can wait for the buyer first', async () => {
    const { claims } = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Wait for the buyer' }),
    );

    expect(await screen.findByText(/Now it is their turn/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(claims.getClaims()).toMatchObject([{ status: 'waiting-for-buyer' }]);
  });

  it('keeps everything when it can’t be sent', async () => {
    openPage(claim, { isDown: true });
    await choose(/Give the money back/);

    await send();

    expect(await screen.findByText(/That wasn’t sent/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  const choose = async (name: RegExp) =>
    userEvent.click(await screen.findByRole('radio', { name }));
  const send = async () =>
    userEvent.click(
      await screen.findByRole('button', { name: 'Send your answer' }),
    );

  function openPage(shown: Claim = claim, { isDown = false } = {}) {
    let sent: ReturnAnswer | undefined;
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideReturnsReceivedFakes({ claims: [shown] }),
        provideApiClientFake(),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (isDown) api.fail('POST', DECISION, 500);
    else
      api.onPost(DECISION, ({ body }) => {
        sent = body as ReturnAnswer;
        return { ...shown, status: 'decided', decision: sent.words };
      });
    TestBed.createComponent(ReturnDecisionPage);
    return { sent: () => sent, claims: TestBed.inject(ClaimRepositoryFake) };
  }
});
