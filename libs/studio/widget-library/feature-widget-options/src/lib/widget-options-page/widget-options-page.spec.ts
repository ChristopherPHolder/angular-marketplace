import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { StudioBackendFake } from '@marketplace/studio/markets/testing';
import { provideWidgetLibraryFakes } from '@marketplace/studio/widget-library/testing';
import { WidgetOptionsPage } from './widget-options-page';

const GALLERY = 'listing/details/gallery';

describe(WidgetOptionsPage, () => {
  it('saves what somebody chooses, for that one place', async () => {
    openPage(GALLERY);
    await screen.findByRole('heading', { name: 'Listing details, in Main' });

    await userEvent.click(await screen.findByRole('radio', { name: '1' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => JSON.stringify(TestBed.inject(StudioBackendFake).saved.pages))
      .toContain('"options":{"ratio":"1"}');
  });

  it('says that nobody sees it while its module is off', async () => {
    openPage('purchase/bag/buy-box');
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();

    draft.edit({ modules: [] });

    await screen.findByText('Its module is switched off', { exact: false });
  });

  it('says so when there is no such widget', async () => {
    openPage('listing/details/teapot');

    await screen.findByText('There is no widget like that');
  });

  function openPage(widget: string) {
    TestBed.configureTestingModule({
      providers: [provideWidgetLibraryFakes(), provideRouter([])],
    });
    TestBed.createComponent(WidgetOptionsPage, {
      bindings: [inputBinding('widget', () => widget)],
    });
  }
});
