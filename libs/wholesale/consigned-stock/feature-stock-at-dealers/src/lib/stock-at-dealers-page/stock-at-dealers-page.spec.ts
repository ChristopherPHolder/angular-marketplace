import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { consignmentTitle } from '@marketplace/entities/consignment/model';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
} from '@marketplace/entities/consignment/testing';
import {
  ConsignedStockSeed,
  provideConsignedStockFakes,
} from '@marketplace/wholesale/consigned-stock/testing';
import { StockAtDealersPage } from '../stock-at-dealers-page/stock-at-dealers-page';

describe(StockAtDealersPage, () => {
  it('shows what there is', async () => {
    const consignments = consignmentMother.list(3, {});
    await openPage({ consignments });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Stock at dealers',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(consignmentTitle(consignments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      consignments: [
        consignmentMother.build({ id: 'demo:1', title: 'Lantern' }),
        consignmentMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ consignments: consignmentMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const consignments = consignmentMother.list(1, {});
    await openPage({ consignments }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ConsignmentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(consignmentTitle(consignments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      consignments: consignmentMother.list(2, { status: 'offered' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ConsignmentRepositoryFake)
          .getConsignments()
          .map(({ status }) => status),
      )
      .toEqual(['accepted', 'accepted']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = consignmentMother.list(2);
    await openPage(
      {
        consignments: [
          { ...first, status: 'offered' },
          { ...second, status: 'accepted' },
        ],
      },
      '?status=accepted',
    );

    expect(
      (await screen.findAllByText(consignmentTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(consignmentTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ConsignedStockSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideConsignedStockFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: StockAtDealersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ConsignmentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
