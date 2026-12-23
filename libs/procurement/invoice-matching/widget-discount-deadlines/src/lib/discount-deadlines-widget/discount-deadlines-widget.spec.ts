import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import {
  InvoiceMatchingSeed,
  provideInvoiceMatchingFakes,
} from '@marketplace/procurement/invoice-matching/testing';
import { DiscountDeadlinesWidget } from '../discount-deadlines-widget/discount-deadlines-widget';

describe(DiscountDeadlinesWidget, () => {
  it('counts down to the next one', async () => {
    mountDiscountDeadlines();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDiscountDeadlines({
      seed: { invoices: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No discount is running')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDiscountDeadlines({
      seed: { invoices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No discount is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDiscountDeadlines({ seed: { invoices: [] } });

    const words = await screen.findByText('No discount is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDiscountDeadlines({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDiscountDeadlines({
    seed = {
      invoices: [
        invoiceMother.build({
          id: 'demo:1',
          status: 'open',
          dueAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InvoiceMatchingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInvoiceMatchingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DiscountDeadlinesWidget);
    return repository;
  }
});
