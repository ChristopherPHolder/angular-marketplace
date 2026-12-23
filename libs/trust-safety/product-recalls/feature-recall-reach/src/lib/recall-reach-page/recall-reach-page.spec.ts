import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Recall, recallTitle } from '@marketplace/entities/recall/model';
import {
  RecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import {
  ProductRecallsSeed,
  provideProductRecallsFakes,
} from '@marketplace/trust-safety/product-recalls/testing';
import { RecallReachPage } from '../recall-reach-page/recall-reach-page';

describe(RecallReachPage, () => {
  it('shows the newest', async () => {
    openPage({ recalls: [recallMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          recallTitle(recallMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ recalls: recallMother.list(3, { status: 'draft' }) });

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
    openPage({ recalls: [] });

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
      (await screen.findAllByText(recallTitle(recallMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Recall notices/ })
      ).getAttribute('href'),
    ).toBe('/wheels/trust-safety/product-recalls');
  });

  function openPage(seed: ProductRecallsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideProductRecallsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RecallRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RecallReachPage);
    return fake;
  }
});
