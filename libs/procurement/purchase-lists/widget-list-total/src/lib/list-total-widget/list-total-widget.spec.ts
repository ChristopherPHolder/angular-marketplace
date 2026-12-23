import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PurchaseListsSeed,
  providePurchaseListsFakes,
} from '@marketplace/procurement/purchase-lists/testing';
import { ListTotalWidget } from '../list-total-widget/list-total-widget';

describe(ListTotalWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountListTotal();
    const slider = await screen.findByRole('slider', {
      name: 'Items on the list',
    });
    const result = () =>
      screen.getByText('Total').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '200' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountListTotal({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PurchaseListsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePurchaseListsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ListTotalWidget);
  }
});
