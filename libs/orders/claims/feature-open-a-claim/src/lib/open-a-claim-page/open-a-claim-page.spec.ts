import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UPLOADED, provideUploadsFake } from '@marketplace/core/media/testing';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { Order } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideClaimsFakes } from '@marketplace/orders/claims/testing';
import { OpenAClaimPage } from './open-a-claim-page';

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();

describe(OpenAClaimPage, () => {
  it('asks the seller for a part of the money, and leads to the claim', async () => {
    openPage({ status: 'delivered' });

    await choose('It is broken');
    await userEvent.type(getWords(), 'The left arm is cracked.');
    await userEvent.upload(
      document.querySelector('input[type=file]') as HTMLInputElement,
      new File(['pixels'], 'crack.jpg', { type: 'image/jpeg' }),
    );
    await screen.findByRole('img', { name: 'crack.jpg' });
    await choose('Part of the money');
    expect(await screen.findByText('€30')).toBeInstanceOf(HTMLElement);
    await send();

    await expect
      .poll(() => TestBed.inject(ClaimRepositoryFake).getClaims())
      .toMatchObject([
        {
          orderId: 'demo:4',
          reason: 'damaged',
          wish: 'partial-refund',
          description: 'The left arm is cracked.',
          amount: { amount: 30, currency: 'EUR' },
          evidence: [UPLOADED],
        },
      ]);
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('/orders/claims/claim/');
  });

  it('says what is missing before it sends anything', async () => {
    openPage({ status: 'delivered' });

    await screen.findByRole('radio', { name: 'It is broken' });
    await send();
    expect(await screen.findByText('Choose what is wrong')).toBeInstanceOf(
      HTMLElement,
    );
    await choose('It is broken');
    await userEvent.type(getWords(), 'The left arm is cracked.');

    expect(
      await screen.findByText('Add at least one photo of what is wrong'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ClaimRepositoryFake).getClaims()).toEqual([]);
  });

  it('offers only what can be wrong with a parcel that is late', async () => {
    openPage({ status: 'shipped', expectedAt: inDays(-2) });

    await screen.findByRole('radio', { name: 'It never arrived' });

    expect(screen.queryByRole('radio', { name: 'It is broken' })).toBeNull();
  });

  it('knows what somebody came for from the warranty', async () => {
    openPage({ status: 'delivered' }, { wish: 'repair' });

    await expect
      .poll(() => isChosen('It is broken') && isChosen('Repair'))
      .toBe(true);
  });

  it('points to the claim that is running already', async () => {
    openPage({ status: 'delivered' }, {}, true);

    const link = await screen.findByRole('link', { name: 'Broken chair' });

    expect(link.getAttribute('href')).toContain('orders/claims/claim/demo:9');
  });

  it('asks for the order when it comes without one', async () => {
    openPage({ status: 'delivered' }, { orderId: undefined });

    expect(
      await screen.findByRole('heading', { name: 'Which order is it about?' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const getWords = () =>
    screen.getByRole('textbox', { name: 'What happened?' });
  const choose = async (name: string) =>
    userEvent.click(await screen.findByRole('radio', { name }));
  const isChosen = (name: string) =>
    (screen.queryByRole('radio', { name }) as HTMLInputElement | null)
      ?.checked ?? false;
  const send = () =>
    userEvent.click(
      screen.getByRole('button', { name: 'Send it to the seller' }),
    );

  function openPage(
    changes: Partial<Order>,
    address: { orderId?: string; wish?: string } = {},
    isRunning = false,
  ) {
    const { orderId, wish } = { orderId: 'demo:4', ...address };
    TestBed.configureTestingModule({
      providers: [
        provideClaimsFakes({
          orders: [
            orderMother.build({
              id: 'demo:4',
              total: { amount: 100, currency: 'EUR' },
              ...changes,
            }),
          ],
          claims: isRunning
            ? [
                claimMother.build({
                  id: 'demo:9',
                  orderId: 'demo:4',
                  subject: 'Broken chair',
                  status: 'waiting-for-seller',
                }),
              ]
            : [],
        }),
        provideUploadsFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(OpenAClaimPage, {
      bindings: [
        inputBinding('orderId', () => orderId),
        inputBinding('wish', () => wish),
      ],
    });
  }
});
