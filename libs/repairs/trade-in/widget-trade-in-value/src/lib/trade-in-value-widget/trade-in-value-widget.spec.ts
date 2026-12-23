import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TradeInSeed,
  provideTradeInFakes,
} from '@marketplace/repairs/trade-in/testing';
import { TradeInValueWidget } from '../trade-in-value-widget/trade-in-value-widget';

describe(TradeInValueWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountTradeInValue();
    const slider = await screen.findByRole('slider', {
      name: 'What it cost new',
    });
    const result = () =>
      screen.getByText('About what you get').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '5000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountTradeInValue({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: TradeInSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTradeInFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TradeInValueWidget);
  }
});
