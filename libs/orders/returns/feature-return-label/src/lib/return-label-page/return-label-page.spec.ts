import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { shipmentMother } from '@marketplace/entities/shipment/testing';
import { provideReturnsFakes } from '@marketplace/orders/returns/testing';
import { ReturnLabelPage } from './return-label-page';

describe(ReturnLabelPage, () => {
  it('sends it to where the parcel came from', async () => {
    openPage();

    expect(await screen.findByText('9 Warehouse Road')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getAllByText('R-A-77-4').length).toBeGreaterThan(0);
    expect(screen.getByText('Hand it in by March 31, 2026')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('prints only the label', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Print the label' }),
    );

    expect(print).toHaveBeenCalledOnce();
    window.dispatchEvent(new Event('afterprint'));
    print.mockRestore();
  });

  it('can be taken back while nobody decided', async () => {
    const fake = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'I keep it after all' }),
    );

    expect(
      await screen.findByText(
        'You took this return back. You keep what you have.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(fake.getClaims()).toMatchObject([{ status: 'withdrawn' }]);
  });

  it('says what was decided', async () => {
    openPage({ status: 'decided', decision: 'You get everything back.' });

    expect(await screen.findByText('You get everything back.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.queryByRole('button', { name: 'I keep it after all' }),
    ).toBeNull();
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('list', { name: 'How it goes on' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(changes: Partial<Claim> = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReturnsFakes({
          claims: [
            claimMother.build({
              id: 'demo:4',
              orderId: 'demo:7',
              status: 'open',
              reason: 'changed-mind',
              decision: undefined,
              ...changes,
            }),
          ],
          orders: [
            orderMother.build({
              id: 'demo:7',
              number: 'A-77',
              status: 'delivered',
              expectedAt: '2026-03-01T12:00:00Z',
            }),
          ],
          shipments: [
            shipmentMother.build({
              orderId: 'demo:7',
              fromAddressName: '9 Warehouse Road',
            }),
          ],
        }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:4' })) },
        },
      ],
    });
    const fake = TestBed.inject(ClaimRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReturnLabelPage);
    return fake;
  }
});
