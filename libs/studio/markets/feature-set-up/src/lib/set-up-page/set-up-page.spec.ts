import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AgentTool, AgentTools } from '@marketplace/core/actions/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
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
    const preview = await screen.findByTitle('Preview of the market');

    await userEvent.click(await screen.findByRole('button', OPEN));

    await screen.findByText('Two Feet is open');
    expect(backend.isOpen).toBe(true);
    expect(backend.published.name).toBe('Two Feet');
    expect(screen.queryByRole('button', OPEN)).toBeNull();
    // The one from before would go back to how the market started.
    expect(screen.getByTitle('Preview of the market')).not.toBe(preview);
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

  it('follows what an agent changes, but not under the hands of somebody', async () => {
    const { backend, draft } = await open();
    const changes = TestBed.inject(LiveChanges);
    backend.saveElsewhere({ name: 'Two Feet' });

    changes.tell({ kind: 'market', id: 'sneakers' });

    await expect.poll(() => draft.changes()).toEqual({ name: 'Two Feet' });

    draft.edit({ name: 'Three Feet' });
    backend.saveElsewhere({ name: 'Four Feet' });
    changes.tell({ kind: 'market', id: 'sneakers' });
    await new Promise((resolve) => setTimeout(resolve, 200));

    expect(draft.waiting()).toEqual(['name']);
    expect(draft.changes()).toEqual({ name: 'Three Feet' });
  });

  it('shows what an agent in the browser tries, and saves it when asked', async () => {
    const { backend, draft, call } = await open();

    const tried = await call('try_changes', { changes: { name: 'Two Feet' } });

    expect(tried).toMatchObject({ name: 'Two Feet', unsaved: ['name'] });
    expect(draft.changes()).toEqual({ name: 'Two Feet' });
    expect(draft.canGo('back', 'name')).toBe(true);
    expect(backend.saved).toEqual({});

    await call('save_changes');

    expect(backend.saved).toEqual({ name: 'Two Feet' });
    expect(backend.isOpen).toBe(false);
  });

  it('leaves the draft alone when what an agent tries makes no sense', async () => {
    const { draft, call } = await open();

    const trying = call('try_changes', { changes: { name: '' } });

    await expect(trying).rejects.toThrow('A name is missing');
    expect(draft.unsaved()).toEqual([]);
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
    const tools = new Map<string, AgentTool>();
    const offer = (tool: AgentTool) => {
      tools.set(tool.name, tool);
      return () => undefined;
    };
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ permissions }),
        provideRouter([]),
        { provide: AgentTools, useValue: { offer } },
      ],
    });
    const backend = TestBed.inject(StudioBackendFake);
    if (!isOpen) backend.close();
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    TestBed.createComponent(SetUpPage);
    return {
      backend,
      draft,
      /** What an agent in the browser does. */
      call: async (name: string, input = {}) => tools.get(name)?.run(input),
    };
  }
});
