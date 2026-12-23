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
  FreightAuditSeed,
  provideFreightAuditFakes,
} from '@marketplace/shipping-desk/freight-audit/testing';
import { OverchargesFoundWidget } from '../overcharges-found-widget/overcharges-found-widget';

describe(OverchargesFoundWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOverchargesFound({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(invoiceMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOverchargesFound({ label: 'In a tab' });

    await screen.findAllByText(invoiceMother.list(1)[0].number);
    expect(screen.queryByRole('heading', { name: 'Overcharges' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOverchargesFound({
      seed: { invoices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No overcharges found');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverchargesFound({ seed: { invoices: [] } });

    const words = await screen.findByText('No overcharges found');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverchargesFound({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOverchargesFound();

    expect(
      (await screen.findAllByText(invoiceMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountOverchargesFound({
    seed = {
      invoices: invoiceMother.list(4, {
        status: 'overdue',
        total: { amount: 700, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FreightAuditSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFreightAuditFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OverchargesFoundWidget);
    return repository;
  }
});
