import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { SetUpPage } from './set-up-page';

const OPEN = { name: 'Open the market' };

describe(SetUpPage, () => {
  it('leads to every decision, and says which ones were made', async () => {
    const { draft } = await open();
    draft.edit({ theme: { 'color-primary': '#7a1f5c' } });

    const steps = await screen.findAllByRole('listitem');

    expect(steps[0].querySelector('a')?.getAttribute('href')).toBe(
      '/sneakers/studio/markets/market-settings',
    );
    const colors = steps.find((step) =>
      within(step).queryByRole('link', { name: 'Colors and letters' }),
    ) as HTMLElement;
    expect(within(colors).getByText('Changed')).toBeTruthy();
    expect(within(steps[0]).getByText('As it started')).toBeTruthy();
  });

  it('opens the market with what was only being edited as well', async () => {
    const { backend, draft } = await open();
    draft.edit({ name: 'Two Feet' });

    await userEvent.click(await screen.findByRole('button', OPEN));

    await screen.findByText('Two Feet is open');
    expect(backend.isOpen).toBe(true);
    expect(backend.published.name).toBe('Two Feet');
    expect(screen.queryByRole('button', OPEN)).toBeNull();
  });

  it('waits until people can read everything', async () => {
    const { backend, draft } = await open();
    backend.setProblems({ section: 'theme', text: 'Text is hard to read' });
    draft.reload();

    await screen.findByText('Text is hard to read');

    expect(screen.getByRole<HTMLButtonElement>('button', OPEN).disabled).toBe(
      true,
    );
  });

  it('leaves opening to those who may', async () => {
    await open(['studio.markets.view', 'studio.themes.view']);

    await screen.findByText('Opening takes another permission.', {
      exact: false,
    });
    expect(screen.queryByRole('button', OPEN)).toBeNull();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('has nothing to open in a market that runs', async () => {
    await open(undefined, { isOpen: true });

    await screen.findByText('Sole Trade is open.', { exact: false });
    expect(screen.queryByRole('button', OPEN)).toBeNull();
  });

  async function open(
    permissions?: readonly string[],
    { isOpen = false } = {},
  ) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    const backend = TestBed.inject(StudioBackendFake);
    if (!isOpen) backend.close();
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    TestBed.createComponent(SetUpPage);
    return { backend, draft };
  }
});
