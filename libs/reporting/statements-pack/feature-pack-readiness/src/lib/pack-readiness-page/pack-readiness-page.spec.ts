import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import {
  StatementsPackSeed,
  provideStatementsPackFakes,
} from '@marketplace/reporting/statements-pack/testing';
import { PackReadinessPage } from '../pack-readiness-page/pack-readiness-page';

describe(PackReadinessPage, () => {
  it('shows the newest', async () => {
    openPage({ documents: [documentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          documentTitle(documentMother.build({ id: 'demo:3' })),
        )
      ).length,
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
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(documentTitle(documentMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Board packs/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/reporting/statements-pack');
  });

  function openPage(seed: StatementsPackSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideStatementsPackFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(DocumentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PackReadinessPage);
    return fake;
  }
});
