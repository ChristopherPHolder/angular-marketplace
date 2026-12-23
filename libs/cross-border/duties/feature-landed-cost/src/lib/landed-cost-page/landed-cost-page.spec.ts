import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  DutiesSeed,
  provideDutiesFakes,
} from '@marketplace/cross-border/duties/testing';
import { categoryTitle } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { LandedCostPage } from '../landed-cost-page/landed-cost-page';

describe(LandedCostPage, () => {
  it('shows the newest', async () => {
    openPage({ categories: [categoryMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          categoryTitle(categoryMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ categories: [] });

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
      (await screen.findAllByText(categoryTitle(categoryMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Duty rates/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/cross-border/duties');
  });

  function openPage(seed: DutiesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDutiesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CategoryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(LandedCostPage);
    return fake;
  }
});
