import { inject } from '@angular/core';
import { offerToAgents } from '@marketplace/core/actions/data-access';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { SET_UP_PAGE, SET_UP_STEPS } from './set-up-steps';
import { Changes, SectionName, StudioDraft } from './studio-draft';

const NOTHING = { type: 'object', properties: {} };

/**
 * What an agent in the browser of somebody in the studio can do: the same as
 * they do on its pages, on the draft of this window. They see each change in
 * the preview and can take it back. Publishing and opening stay with them.
 * Call it where `inject()` works.
 */
export function letAgentsHelp(): void {
  const draft = inject(StudioDraft);
  const navigation = inject(Navigation);

  const state = (sections: readonly string[] = []) => {
    const market = draft.configuration();
    if (!market) throw new Error('The market is still loading. Try again');
    return {
      market: market.market,
      name: market.name,
      isOpen: draft.isOpen(),
      unsaved: draft.unsaved(),
      saved: draft.waiting(),
      problems: draft.problems(),
      sections: Object.fromEntries(
        sections.map((name) => [name, market[name as SectionName] ?? null]),
      ),
    };
  };

  offerToAgents(
    {
      name: 'read_market',
      description:
        'The market whose studio is open: whether it is open to everybody, which sections of its draft changed, and what keeps it from being published. Name sections to read them, such as `theme`, `navigation`, `selling`, `pages` or `texts`.',
      input: {
        type: 'object',
        properties: { sections: { type: 'array', items: { type: 'string' } } },
      },
      onlyReads: true,
      run: ({ sections }) => state(sections as readonly string[] | undefined),
    },
    {
      name: 'try_changes',
      description:
        'Changes sections of the market in this window only, and shows them in the preview. Each section is replaced as a whole, so read it first and send all of it. Nothing is saved: the person can look, and take it back.',
      input: {
        type: 'object',
        properties: {
          changes: {
            type: 'object',
            description: 'By section, such as `{ "name": "Low Tide" }`',
          },
        },
        required: ['changes'],
      },
      run: async ({ changes }) => {
        const checked = await draft.check(changes as Changes);
        draft.edit(checked.changes);
        return {
          ...state(Object.keys(checked.changes)),
          problems: checked.problems,
        };
      },
    },
    {
      name: 'save_changes',
      description:
        'Saves what was tried to the draft, for everybody who works in this studio. Visitors still see nothing of it: the person publishes the draft or opens the market themselves.',
      input: NOTHING,
      run: async () => {
        await draft.save(...draft.unsaved());
        return state();
      },
    },
    {
      name: 'show_step',
      description:
        'Shows the person one of the pages where a market is set up, to decide something there together.',
      input: {
        type: 'object',
        properties: {
          page: {
            type: 'string',
            enum: [SET_UP_PAGE, ...SET_UP_STEPS.map(({ path }) => path)],
          },
        },
        required: ['page'],
      },
      run: async ({ page }) => ({
        isShown: await navigation.open(`${page}`),
      }),
    },
  );
}
