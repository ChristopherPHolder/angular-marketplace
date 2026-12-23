import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { requisitionTitle } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import {
  SpareSuppliesSeed,
  provideSpareSuppliesFakes,
} from '@marketplace/facilities/spare-supplies/testing';
import { SupplyConsumptionPage } from '../supply-consumption-page/supply-consumption-page';

describe(SupplyConsumptionPage, () => {
  it('shows the newest', async () => {
    openPage({ requisitions: [requisitionMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          requisitionTitle(requisitionMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ requisitions: requisitionMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ requisitions: [] });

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
          requisitionTitle(requisitionMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Facility supplies/ })
      ).getAttribute('href'),
    ).toBe('/wheels/facilities/spare-supplies');
  });

  function openPage(seed: SpareSuppliesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSpareSuppliesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RequisitionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SupplyConsumptionPage);
    return fake;
  }
});
