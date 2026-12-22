import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { QuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { provideFinanceFakes } from '@marketplace/services/finance/testing';
import { FinanceApplicationPage } from './finance-application-page';

describe(FinanceApplicationPage, () => {
  it('asks the bank somebody chose for the loan they put together', async () => {
    const { quotes, api } = await openPage();

    await fillInEverything({ income: 3400, costs: 1600 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it to the bank' }),
    );

    expect(
      await screen.findByText(
        'The bank has it. You hear from them within two days.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(quotes.getQuotes()).toMatchObject([
      {
        title: 'Loan over 24 months',
        provider: 'Fairlane Finance',
        kind: 'loan',
        listingId: 'demo:7',
        interest: 5.4,
        months: 24,
        status: 'requested',
      },
    ]);
    expect(api.writes).toMatchObject([
      { body: { about: 'demo:new-1', answers: { income: 3400, work: 'job' } } },
    ]);
  });

  it.each([
    { income: 3400, costs: 1600, says: /fits well/ },
    { income: 2000, costs: 1200, says: /tight/ },
    { income: 1500, costs: 1200, says: /almost nothing would be left/ },
  ])(
    'says how it fits with $income coming in and $costs going out',
    async ({ income, costs, says }) => {
      await openPage();

      await fillInEverything({ income, costs });

      expect(await screen.findByText(says)).toBeInstanceOf(HTMLElement);
    },
  );

  it('keeps the answers when the bank can’t be reached', async () => {
    const { quotes } = await openPage();
    await fillInEverything({ income: 3400, costs: 1600 });
    quotes.refuse(503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it to the bank' }),
    );

    expect(
      await screen.findByText(/Your answers are still here/),
    ).toBeInstanceOf(HTMLElement);
  });

  async function fillInEverything(money: { income: number; costs: number }) {
    await fillInForm({
      'Your birthday': '1990-04-12',
      'Where you live': 'Mill Lane 4, Harborview',
      'Phone number': '0170 555 01 23',
    });
    await goOn();
    await fillInForm({
      'What you live from': 'A job',
      'What you get a month': money.income,
      'What you need a month': money.costs,
    });
    await goOn();
    await fillInForm({ 'The bank may check what I wrote': true });
    await goOn();
  }

  const goOn = () =>
    userEvent.click(screen.getByRole('button', { name: 'Continue' }));

  async function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideFinanceFakes({
          listings: [listingMother.build({ id: 'demo:7', title: 'Comet 3' })],
          quotes: [],
        }),
        provideApiClientFake(),
        provideRouter([
          { path: 'apply', component: FinanceApplicationPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(
      '/apply?price=15000&down=3000&months=24&lender=Fairlane%20Finance&listing=demo:7',
    );
    await screen.findByText('Comet 3');
    return {
      quotes: TestBed.inject(QuoteRepositoryFake),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
