import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { StudioBackendFake } from '@marketplace/studio/markets/testing';
import {
  ThemesSeed,
  provideThemesFakes,
} from '@marketplace/studio/themes/testing';
import { ThemeEditorPage } from './theme-editor-page';

describe(ThemeEditorPage, () => {
  it('saves a new color as a draft', async () => {
    openPage();
    const save = await screen.findByRole('button', { name: 'Save the draft' });

    await userEvent.click(screen.getByRole('radio', { name: 'Violet' }));
    await userEvent.click(save);

    const backend = TestBed.inject(StudioBackendFake);
    await expect
      .poll(() => backend.saved.theme)
      .toMatchObject({ 'color-primary': '#6a2fd6' });
    await screen.findByText('Saved as a draft.', { exact: false });
  });

  it('takes changes back', async () => {
    openPage();
    const teal = await screen.findByRole('radio', { name: 'Teal' });
    expect(teal).toHaveProperty('checked', true);

    await userEvent.click(screen.getByRole('radio', { name: 'Cherry' }));
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));

    await expect
      .poll(() => screen.getByRole('radio', { name: 'Teal' }))
      .toHaveProperty('checked', true);
  });

  it('warns while somebody chooses, not when it is too late', async () => {
    openPage({ theme: { 'color-text': '#c9c9c9' } });

    await screen.findByText('Not everybody can read this yet');
    expect(screen.getAllByText('Hard to read').length).toBeGreaterThan(0);
  });

  it('keeps the change when somebody else was faster', async () => {
    openPage();
    await screen.findByRole('radio', { name: 'Violet' });
    TestBed.inject(StudioBackendFake).saveElsewhere({ name: 'Theirs' });

    await userEvent.click(screen.getByRole('radio', { name: 'Violet' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await screen.findByText('Somebody changed this in the meantime', {
      exact: false,
    });
    expect(screen.getByRole('radio', { name: 'Violet' })).toHaveProperty(
      'checked',
      true,
    );
  });

  it('makes colors that can be read again', async () => {
    openPage({ theme: { 'color-text': '#c9c9c9' } });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make it readable' }),
    );

    expect(screen.getByText('Everybody can read this')).toBeTruthy();
    expect(screen.queryByText('Hard to read')).toBeNull();
  });

  it('has colors of its own for the night', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add colors for the night' }),
    );
    expect(screen.getByRole('radio', { name: 'At night' })).toHaveProperty(
      'checked',
      true,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Violet' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    const backend = TestBed.inject(StudioBackendFake);
    await expect
      .poll(() => backend.saved.theme)
      .toMatchObject({
        'color-primary': '#0f766e',
        'night-color-primary': '#6a2fd6',
      });
  });

  it('makes every color from one', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'All colors from one' }),
    );
    const dialog = within(
      screen.getByRole('dialog', { name: 'All colors from one' }),
    );
    await userEvent.click(dialog.getByRole('radio', { name: 'Dark' }));
    await userEvent.click(
      dialog.getByRole('button', { name: 'Use these colors' }),
    );

    expect(screen.getByText('Everybody can read this')).toBeTruthy();
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );
    const backend = TestBed.inject(StudioBackendFake);
    await expect
      .poll(() => backend.saved.theme?.['color-background'])
      .toMatch(/^#1/);
  });

  it('brings a theme in from elsewhere, and says what it can’t use', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'The theme as a file' }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: /Design tokens/ }),
      '--color-primary: #6a2fd6; --brand: #ffffff;',
    );
    expect(screen.getByText(/Left out: brand/)).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Use it' }));

    expect(screen.getByRole('radio', { name: 'Violet' })).toHaveProperty(
      'checked',
      true,
    );
  });

  it('can only be looked at without the permission to change it', async () => {
    openPage({ permissions: ['studio.themes.view'] });

    await screen.findByText('You can look around here', { exact: false });
    expect(screen.queryByRole('button', { name: 'Save the draft' })).toBeNull();
    expect(screen.getByRole('radio', { name: 'Violet' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  it('tries again after a failure', async () => {
    const api = openPage(undefined, (api) =>
      api.fail('GET', 'markets/sneakers/draft'),
    );
    const again = await screen.findByRole('button', { name: /again/i });

    TestBed.inject(StudioBackendFake).start(
      TestBed.inject(StudioBackendFake).published,
    );
    await userEvent.click(again);

    await screen.findByRole('radio', { name: 'Violet' });
    expect(api.reads.length).toBeGreaterThan(1);
  });

  function openPage(
    seed?: ThemesSeed,
    prepare?: (api: ApiClientFake) => void,
  ): ApiClientFake {
    TestBed.configureTestingModule({
      providers: [provideThemesFakes(seed), provideRouter([])],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare?.(api);
    TestBed.createComponent(ThemeEditorPage);
    return api;
  }
});
