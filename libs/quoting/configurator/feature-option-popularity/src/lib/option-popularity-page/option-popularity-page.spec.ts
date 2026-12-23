import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  ConfiguratorSeed,
  provideConfiguratorFakes,
} from '@marketplace/quoting/configurator/testing';
import { OptionPopularityPage } from '../option-popularity-page/option-popularity-page';

describe(OptionPopularityPage, () => {
  it('shows the newest', async () => {
    openPage({ items: [itemMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          itemTitle(itemMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ items: itemMother.list(3, { status: 'draft' }) });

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
    openPage({ items: [] });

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
      (await screen.findAllByText(itemTitle(itemMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Configurable offers/ })
      ).getAttribute('href'),
    ).toBe('/wheels/quoting/configurator');
  });

  function openPage(seed: ConfiguratorSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideConfiguratorFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ItemRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(OptionPopularityPage);
    return fake;
  }
});
