import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellingRules } from '@marketplace/core/configuration/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { FeeCalculatorWidget } from './fee-calculator-widget';

describe(FeeCalculatorWidget, () => {
  it('says what the seller gets, and which fee counts', async () => {
    openWidget({
      fees: [
        { name: 'Auctions', ways: ['auction'], percent: 10 },
        { name: 'Usual', percent: 8, fixed: 0.5 },
      ],
    });
    await screen.findByText('Fee: Usual');
    await screen.findByText(/^€91/);

    await userEvent.selectOptions(
      await screen.findByLabelText('Sold as'),
      'auction',
    );

    await screen.findByText('Fee: Auctions');
    await screen.findByText(/^€90/);
  });

  it('is honest about a market without fees', async () => {
    openWidget();

    await screen.findByText('No fee fits, so the seller gets everything.');
  });

  function openWidget(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: { selling } })],
    });
    TestBed.createComponent(FeeCalculatorWidget);
  }
});
