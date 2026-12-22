import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { StudioBackendFake } from '@marketplace/studio/markets/testing';
import { ChooseAPageTemplatePage } from './choose-a-page-template-page';

const PAGE = 'listing-details';

describe(ChooseAPageTemplatePage, () => {
  it('changes the template of the page in the address', async () => {
    await openPage();

    await userEvent.click(screen.getByRole('radio', { name: 'Tabs' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved.pages?.[PAGE])
      .toMatchObject({
        template: 'tabs',
        slots: { side: [{ widgets: [{ widget: 'purchase/bag/buy-box' }] }] },
      });
  });

  it('starts with what suits the page, and has the rest as well', async () => {
    await openPage();
    expect(screen.queryByRole('radio', { name: 'Magazine' })).toBeNull();

    await userEvent.click(
      screen.getByRole('button', { name: 'Show templates for other pages' }),
    );
    await userEvent.click(
      await screen.findByRole('radio', { name: 'Magazine' }),
    );

    await expect
      .poll(() => screen.getByRole('radio', { name: 'Two columns' }))
      .toHaveProperty('checked', false);
  });

  async function openPage() {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes(), provideRouter([])],
    });
    TestBed.createComponent(ChooseAPageTemplatePage, {
      bindings: [inputBinding('pageName', () => PAGE)],
    });
    const chosen = await screen.findByRole('radio', { name: 'Two columns' });
    expect(chosen).toHaveProperty('checked', true);
  }
});
