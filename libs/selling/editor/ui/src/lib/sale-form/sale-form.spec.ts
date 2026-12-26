import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SellerQuestions } from '@marketplace/core/configuration/util';
import { EMPTY_EDITOR, EditorValues } from '@marketplace/selling/editor/util';
import { SaleForm } from './sale-form';

describe(SaleForm, () => {
  it('offers only the ways this market has', async () => {
    mountForm({ modules: ['purchase/offers'] });

    expect(
      await screen.findByRole('radio', { name: /Offers welcome/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('radio', { name: /Auction/ })).toBeNull();
  });

  it('asks an auction for its last day, and for no versions', async () => {
    const values = mountForm({ modules: ['purchase/auctions'] });

    await userEvent.click(screen.getByRole('radio', { name: /Auction/ }));

    expect(values().saleMode).toBe('auction');
    expect(await screen.findByLabelText('Last day')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Sizes, colours and versions')).toBeNull();
  });

  it('asks for the currency only where there are several', async () => {
    const values = mountForm({ currencies: ['EUR', 'USD'] });

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Currency' }),
      'USD',
    );

    expect(values().currency).toBe('USD');
  });

  it('says where it is sent, and what that costs there', async () => {
    const values = mountForm();

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'In my country' }),
    );
    const shipping = await screen.findByLabelText('Shipping in EUR');
    await userEvent.clear(shipping);
    await userEvent.type(shipping, '4.9');
    await userEvent.tab();

    expect(values().attributes['ships-to']).toEqual([
      expect.stringMatching(/^home \| 4\.9 \|/),
    ]);
  });

  it('counts the pieces from the versions', async () => {
    const values = mountForm({
      start: { attributes: { variants: ['Size=S | 2', 'Size=M | 3'] } },
    });
    await userEvent.click(screen.getByRole('button', { name: 'Remove S' }));

    expect(values()).toMatchObject({
      quantity: 3,
      attributes: { variants: ['Size=M | 3'] },
    });
  });

  it('asks only what makes sense in this market', async () => {
    mountForm({ asks: { quantity: false, versions: false, shipping: false } });

    expect(await screen.findByLabelText('Price')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByLabelText('How many do you have?')).toBeNull();
    expect(screen.queryByText('Sizes, colours and versions')).toBeNull();
    expect(screen.queryByText('Where you send it')).toBeNull();
  });

  function mountForm({
    modules = [],
    currencies = [],
    asks,
    start = {},
  }: {
    currencies?: readonly string[];
    asks?: SellerQuestions;
    modules?: readonly string[];
    start?: Partial<EditorValues>;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'wheels',
          currency: 'EUR',
          selling: { currencies, asks },
          modules: ['selling/editor', ...modules],
        }),
      ],
    });
    const { componentInstance } = TestBed.createComponent(Sale);
    componentInstance.values.update((values) => ({ ...values, ...start }));
    TestBed.tick();
    return componentInstance.values;
  }
});

@Component({
  imports: [SaleForm],
  template: `<selling-sale-form
    [values]="values()"
    (changed)="change($event)"
  />`,
})
class Sale {
  readonly values = signal<EditorValues>(EMPTY_EDITOR);

  protected change(changes: Partial<EditorValues>): void {
    this.values.update((values) => ({ ...values, ...changes }));
  }
}
