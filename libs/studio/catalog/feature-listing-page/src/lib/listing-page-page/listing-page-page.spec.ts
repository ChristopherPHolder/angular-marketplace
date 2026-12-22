import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { ListingPagePage } from './listing-page-page';

describe(ListingPagePage, () => {
  it('adds a widget only for one kind, and takes it away again', async () => {
    openPage();
    expect(
      await screen.findByText(/Every listing shows here: .*Buy box/),
    ).toBeTruthy();

    await click('Add a group to Side');
    const drawer = await screen.findByRole('dialog', {
      name: 'Choose a widget',
    });
    await userEvent.click(
      within(drawer).getByRole('button', { name: /^Gallery/ }),
    );
    await click('Done');
    await click('Save the draft');

    await expect
      .poll(() => saved()?.slots)
      .toEqual({
        side: [
          {
            arrange: 'stack',
            widgets: [{ widget: 'listing/details/gallery' }],
          },
        ],
      });

    await click('Remove Group 1 in Side');
    await click('Save the draft');

    await expect.poll(() => saved()?.slots).toBeUndefined();
  });

  const click = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  const saved = () =>
    TestBed.inject(StudioBackendFake).saved.catalog?.['sneaker'];

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideRouter([])],
    });
    TestBed.createComponent(ListingPagePage, {
      bindings: [inputBinding('kindName', () => 'sneaker')],
    });
  }
});
