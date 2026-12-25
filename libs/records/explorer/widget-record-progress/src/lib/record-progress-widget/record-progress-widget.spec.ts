import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { screen } from '@testing-library/dom';
import { RecordProgressWidget } from './record-progress-widget';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const ORDERS = [
  orderMother.build({ id: 'demo:1', status: 'paid', total: euros(10) }),
  orderMother.build({ id: 'demo:2', status: 'placed', total: euros(50) }),
  orderMother.build({ id: 'demo:3', status: 'paid', total: euros(20) }),
];

describe(RecordProgressWidget, () => {
  it('counts those that are done, out of all of them', async () => {
    mount({ done: 'paid', reached: 'paid already', open: 'to pay' });

    const text = await textAround(/paid already/);
    expect(text).toContain('2');
    expect(text).toContain('1 to pay');
  });

  it('adds up money against what a market aims for', async () => {
    mount({ done: 'paid', sum: 'total', target: 100, open: 'to go' });

    const text = await textAround(/to go/);
    expect(text).toContain('€30');
    expect(text).toContain('€70 to go');
  });
});

async function textAround(words: RegExp): Promise<string> {
  const found = await screen.findAllByText(words);
  return (found[0].closest('core-goal')?.textContent ?? '').replace(
    /\s+/g,
    ' ',
  );
}

function mount(options: object): void {
  TestBed.configureTestingModule({
    providers: [
      provideMarket(),
      provideWidget({ options: { kind: 'order', ...options } }),
      provideOrderRepositoryFake(),
    ],
  });
  TestBed.inject(OrderRepositoryFake).set(ORDERS);
  TestBed.createComponent(RecordProgressWidget);
}
