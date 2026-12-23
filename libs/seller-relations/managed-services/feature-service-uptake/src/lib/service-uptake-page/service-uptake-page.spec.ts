import { Service } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  ManagedServicesSeed,
  provideManagedServicesFakes,
} from '@marketplace/seller-relations/managed-services/testing';
import { ServiceUptakePage } from '../service-uptake-page/service-uptake-page';

describe(ServiceUptakePage, () => {
  it('shows the newest', async () => {
    openPage({ partners: [partnerMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          partnerTitle(partnerMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ partners: partnerMother.list(3, { status: 'applied' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Wants to join')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ partners: [] });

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
      (await screen.findAllByText(partnerTitle(partnerMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', {
          name: /Service providers for sellers/,
        })
      ).getAttribute('href'),
    ).toBe('/wheels/seller-relations/managed-services');
  });

  function openPage(seed: ManagedServicesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideManagedServicesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PartnerRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ServiceUptakePage);
    return fake;
  }
});
