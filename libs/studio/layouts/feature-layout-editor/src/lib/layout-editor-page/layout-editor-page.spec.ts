import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { StudioBackendFake } from '@marketplace/studio/markets/testing';
import { LayoutEditorPage } from './layout-editor-page';

const PAGE = 'listing-details';

describe(LayoutEditorPage, () => {
  it('puts a widget in a place and says how it looks there', async () => {
    await openPage();

    await click('Add a group to Related');
    await click(/^Gallery/);
    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Design' }),
      'Full bleed',
    );
    await userEvent.click(await screen.findByRole('radio', { name: '1' }));
    await click('Use these settings');
    await click('Done');
    await click('Save the draft');

    await expect
      .poll(() => readSaved().slots['related'])
      .toEqual([
        {
          arrange: 'stack',
          widgets: [
            {
              widget: 'listing/details/gallery',
              design: 'full-bleed',
              options: { ratio: '1' },
            },
          ],
        },
      ]);
  });

  it('moves a widget to another place of the template', async () => {
    await openPage();

    await click('Buy box');
    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Stands in' }),
      'Actions',
    );
    await click('Done');
    await click('Save the draft');

    await expect
      .poll(() => readSaved().slots['actions']?.[0].widgets)
      .toEqual([{ widget: 'purchase/bag/buy-box' }]);
    expect(readSaved().slots['side'][0].widgets).toEqual([]);
  });

  it('asks an arrangement what can be chosen about it', async () => {
    await openPage();
    const [first] = await screen.findAllByRole('combobox', {
      name: 'Arranged as',
    });

    await userEvent.selectOptions(first, 'columns');

    await screen.findByText('Fine-tune the arrangement');
  });

  it('takes a widget off the page', async () => {
    await openPage();

    await click('Buy box');
    await click('Take it off the page');

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Buy box' }))
      .toBeNull();
  });

  it('can only be looked at without the permission to change it', async () => {
    await openPage(['studio.layouts.view']);

    await screen.findByText('You can look around here', { exact: false });
    expect(screen.queryByRole('button', { name: 'Save the draft' })).toBeNull();
    expect(screen.queryByRole('button', { name: /^Add/ })).toBeNull();
  });

  async function click(name: string | RegExp) {
    const dialog = screen.queryByRole('dialog');
    const place = dialog ? within(dialog) : screen;
    await userEvent.click(await place.findByRole('button', { name }));
  }

  const readSaved = () =>
    TestBed.inject(StudioBackendFake).saved.pages?.[PAGE] ?? {
      template: '',
      slots: {},
    };

  async function openPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes({ permissions }), provideRouter([])],
    });
    TestBed.createComponent(LayoutEditorPage, {
      bindings: [inputBinding('pageName', () => PAGE)],
    });
    await screen.findByRole('heading', { name: 'Listing details' });
  }
});
