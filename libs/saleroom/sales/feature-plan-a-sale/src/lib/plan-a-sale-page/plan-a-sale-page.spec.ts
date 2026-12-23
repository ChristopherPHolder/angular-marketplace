import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { AuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import { provideSalesFakes } from '@marketplace/saleroom/sales/testing';
import { PlanASalePage } from '../plan-a-sale-page/plan-a-sale-page';

describe(PlanASalePage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      About: 'Close to the water, if possible',
      Where: 'Online',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({
      Starts: '2026-04-02',
      Ends: '2026-04-02',
      'Buyer’s premium': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the sale' }),
    );

    expect(
      await screen.findByText('It is planned. Add the lots next.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(AuctionSaleRepositoryFake).getAuctionSales(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(AuctionSaleRepositoryFake).getAuctionSales()).toEqual(
      [],
    );
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      About: 'Close to the water, if possible',
      Where: 'Online',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({
      Starts: '2026-04-02',
      Ends: '2026-04-02',
      'Buyer’s premium': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change In a few words' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change In a few words' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'In a few words' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(AuctionSaleRepositoryFake).refuse(503);
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      About: 'Close to the water, if possible',
      Where: 'Online',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({
      Starts: '2026-04-02',
      Ends: '2026-04-02',
      'Buyer’s premium': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the sale' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideSalesFakes({ auctionSales: [] }), provideRouter([])],
    });
    TestBed.createComponent(PlanASalePage);
  }
});
