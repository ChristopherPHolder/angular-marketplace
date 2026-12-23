import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { ConsignmentTurnoverPage } from '../consignment-turnover-page/consignment-turnover-page';

describe(ConsignmentTurnoverPage, () => {
  it('shows the newest', async () => {
    openPage({ consignments: [consignmentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          consignmentTitle(consignmentMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      consignments: consignmentMother.list(3, { status: 'offered' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Offered')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ consignments: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          consignmentTitle(consignmentMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Stock at dealers/ })
      ).getAttribute('href'),
    ).toBe('/wheels/wholesale/consigned-stock');
  });

  function openPage(seed: ConsignedStockSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideConsignedStockFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ConsignmentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConsignmentTurnoverPage);
    return fake;
  }
});
