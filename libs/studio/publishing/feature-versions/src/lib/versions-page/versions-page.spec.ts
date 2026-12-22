import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Changes, StudioDraft } from '@marketplace/studio/markets/data-access';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { VersionsPage } from './versions-page';

describe(VersionsPage, () => {
  it('says what makes two versions different', async () => {
    await open();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare version 1' }),
    );
    expect(await screen.findByText('Three Feet')).toBeTruthy();

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Compared to' }),
      '2',
    );

    expect(await screen.findByText('Two Feet')).toBeTruthy();
    expect(screen.queryByText('Three Feet')).toBeNull();
  });

  it('brings an earlier version back as a draft', async () => {
    const backend = await open();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Go back to version 1' }),
    );

    await screen.findByText(/Version 1 is your draft now/);
    expect(backend.published.name).toBe('Three Feet');
    expect(backend.saved.name).toBe('Sole Trade');
  });

  it('shows only the versions that changed one part', async () => {
    await open(undefined, 'studio/themes');

    await screen.findByText('A darker green');

    // How it started belongs to every part.
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('leaves going back to people who may publish', async () => {
    await open([
      'studio.publishing.view',
      'studio.markets.manage',
      'studio.themes.manage',
    ]);

    await screen.findByText('A darker green');

    expect(screen.queryByRole('button', { name: /Go back/ })).toBeNull();
  });

  async function open(permissions?: readonly string[], part?: string) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    const publish = async (changes: Changes, note?: string) => {
      draft.edit(changes);
      await draft.save('name', 'theme');
      await draft.publish(note);
    };
    await publish({ name: 'Two Feet' });
    await publish(
      { name: 'Three Feet', theme: { 'color-primary': '#0b4f4a' } },
      'A darker green',
    );
    TestBed.createComponent(VersionsPage).componentRef.setInput('part', part);
    return TestBed.inject(StudioBackendFake);
  }
});
