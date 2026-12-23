import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  InvoiceStatus,
  invoiceTitle,
} from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { provideCollectionsAgencyFakes } from '@marketplace/treasury/collections-agency/testing';
import { CollectionCasePage } from '../collection-case-page/collection-case-page';

describe(CollectionCasePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(invoiceTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(invoiceTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(invoiceTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    await expect
      .poll(() => fake.getInvoices())
      .toMatchObject([{ status: 'cancelled' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Issued')).length).toBeGreaterThan(0);
  });

  const ONE = invoiceMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: InvoiceStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsAgencyFakes({ invoices: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(InvoiceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CollectionCasePage);
    return fake;
  }
});
