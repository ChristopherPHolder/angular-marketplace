import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { WhereTheMoneyGoesOptions } from '../where-the-money-goes-options';
import { WhereTheMoneyGoesWidget } from './where-the-money-goes-widget';

describe(WhereTheMoneyGoesWidget, () => {
  it('shares the price out, with nothing left over', async () => {
    await mountMoney({ amount: 200, ownPercent: 10, others: [] });

    expect(readParts(0)).toEqual(['€180 The seller', '€20 Tidewater']);
  });

  it('follows the price somebody moves', async () => {
    await mountMoney({ amount: 200, ownPercent: 10, others: [] });

    movePriceTo('500');

    await expect
      .poll(() => readParts(0))
      .toEqual(['€450 The seller', '€50 Tidewater']);
  });

  it('says what the company does with its part', async () => {
    await mountMoney({
      amount: 100,
      ownPercent: 10,
      uses: [{ label: 'Paint', percent: 75 }],
      profitLabel: 'What we keep',
    });

    expect(readParts(1)).toEqual(['€7.50 Paint', '€2.50 What we keep']);
  });

  it('keeps quiet about it when the market says nothing', async () => {
    await mountMoney({ uses: [] });

    expect(screen.getAllByRole('list')).toHaveLength(1);
  });

  function readParts(bar: number) {
    return within(screen.getAllByRole('list')[bar])
      .getAllByRole('listitem')
      .map((part) =>
        [...part.querySelectorAll('strong, span')]
          .map(({ textContent }) => textContent)
          .join(' '),
      );
  }

  function movePriceTo(value: string) {
    const slider = screen.getByRole<HTMLInputElement>('slider');
    slider.value = value;
    slider.dispatchEvent(new Event('input'));
  }

  async function mountMoney(options: Partial<WhereTheMoneyGoesOptions>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater', currency: 'EUR', language: 'en' }),
        provideWidget({ options: { ...options } }),
      ],
    });
    TestBed.createComponent(WhereTheMoneyGoesWidget);
    await screen.findByText('The seller');
  }
});
