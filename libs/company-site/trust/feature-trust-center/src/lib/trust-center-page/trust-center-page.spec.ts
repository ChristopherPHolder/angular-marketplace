import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TrustSeed,
  provideTrustFakes,
} from '@marketplace/company-site/trust/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { TrustCenterPage } from '../trust-center-page/trust-center-page';

/** One that belongs on this page. */
const ONE = documentMother.build({ id: 'demo:3', kind: 'policy' });

describe(TrustCenterPage, () => {
  it('shows the newest', async () => {
    openPage({ documents: [ONE] });

    expect(
      (await screen.findAllByText(documentTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ documents: documentMother.list(3, { status: 'draft' }) });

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
    openPage({ documents: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ documents: [ONE] }, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(documentTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Security questions/ })
      ).getAttribute('href'),
    ).toBe('/wheels/company-site/trust/security-questions');
  });

  function openPage(seed: TrustSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTrustFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(DocumentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TrustCenterPage);
    return fake;
  }
});
