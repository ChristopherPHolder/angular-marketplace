import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'advice/match-score': {
    like: 'blocks/numbers/score',
    options: {
      title: 'Does it suit you?',
      parts: [
        { name: 'Easy to start with', share: 90, text: 'Nothing to set up' },
        { name: 'Space it needs', share: 70, text: 'Fits in a small room' },
        { name: 'Running costs', share: 65, text: 'Parts now and then' },
        { name: 'How long it lasts', share: 85, text: 'Made to be repaired' },
      ],
    },
  },
};
