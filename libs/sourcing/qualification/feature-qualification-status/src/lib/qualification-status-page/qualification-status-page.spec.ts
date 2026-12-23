import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import {
  QualificationSeed,
  provideQualificationFakes,
} from '@marketplace/sourcing/qualification/testing';
import { QualificationStatusPage } from '../qualification-status-page/qualification-status-page';

describe(QualificationStatusPage, () => {
  it('shows the newest', async () => {
    openPage({ suppliers: [supplierMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          supplierTitle(supplierMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ suppliers: supplierMother.list(3, { status: 'proposed' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Proposed')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ suppliers: [] });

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
      (await screen.findAllByText(supplierTitle(supplierMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Qualification queue/ })
      ).getAttribute('href'),
    ).toBe('/wheels/sourcing/qualification');
  });

  function openPage(seed: QualificationSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideQualificationFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SupplierRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(QualificationStatusPage);
    return fake;
  }
});
