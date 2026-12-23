import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { certificateTitle } from '@marketplace/entities/certificate/model';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import {
  RenterChecksSeed,
  provideRenterChecksFakes,
} from '@marketplace/rentals/renter-checks/testing';
import { ApprovalRatesPage } from '../approval-rates-page/approval-rates-page';

describe(ApprovalRatesPage, () => {
  it('shows the newest', async () => {
    openPage({ certificates: [certificateMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          certificateTitle(certificateMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      certificates: certificateMother.list(3, { status: 'pending' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('To check')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ certificates: [] });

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
          certificateTitle(certificateMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Renter checks/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rentals/renter-checks');
  });

  function openPage(seed: RenterChecksSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRenterChecksFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CertificateRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ApprovalRatesPage);
    return fake;
  }
});
