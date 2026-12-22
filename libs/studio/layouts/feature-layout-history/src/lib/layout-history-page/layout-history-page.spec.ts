import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { StudioBackendFake } from '@marketplace/studio/markets/testing';
import { LayoutHistoryPage } from './layout-history-page';

describe(LayoutHistoryPage, () => {
  it('makes a draft of an earlier version', async () => {
    await openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Go back to version 1' }),
    );

    await screen.findByText('Version 1 is your draft now.', { exact: false });
    const backend = TestBed.inject(StudioBackendFake);
    expect(backend.saved).toMatchObject({ frame: 'header-and-footer' });
    expect(backend.published.frame).toBe('bottom-tabs');
  });

  it('leaves out versions that changed something else', async () => {
    await openPage(async (draft) => {
      draft.edit({ name: 'Another name' });
      await draft.save('name');
      await draft.publish('A better name');
    });

    await screen.findByText('Tabs for everybody');
    expect(screen.queryByText('A better name')).toBeNull();
  });

  it('can only be looked at without the permission to change it', async () => {
    await openPage(undefined, ['studio.layouts.view']);

    await screen.findByText('Tabs for everybody');
    expect(screen.queryByRole('button', { name: /Go back/ })).toBeNull();
  });

  async function openPage(
    prepare?: (draft: StudioDraft) => Promise<void>,
    permissions?: readonly string[],
  ) {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes({ permissions }), provideRouter([])],
    });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    draft.edit({ frame: 'bottom-tabs' });
    await draft.save('frame');
    await draft.publish('Tabs for everybody');
    await prepare?.(draft);
    TestBed.createComponent(LayoutHistoryPage);
  }
});
