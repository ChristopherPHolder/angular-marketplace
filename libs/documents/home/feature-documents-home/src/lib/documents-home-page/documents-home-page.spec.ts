import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/documents/home/testing';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { DocumentsHomePage } from '../documents-home-page/documents-home-page';

describe(DocumentsHomePage, () => {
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

  function openPage(seed: HomeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(DocumentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DocumentsHomePage);
    return fake;
  }
});
