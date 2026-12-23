import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { companyTitle } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import {
  DealersSeed,
  provideDealersFakes,
} from '@marketplace/wholesale/dealers/testing';
import { DealerNetworkPage } from '../dealer-network-page/dealer-network-page';

describe(DealerNetworkPage, () => {
  it('shows the newest', async () => {
    openPage({ companies: [companyMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          companyTitle(companyMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ companies: companyMother.list(3, { status: 'prospect' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Nothing agreed yet')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ companies: [] });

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
      (await screen.findAllByText(companyTitle(companyMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Dealers/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/wholesale/dealers');
  });

  function openPage(seed: DealersSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDealersFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CompanyRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DealerNetworkPage);
    return fake;
  }
});
