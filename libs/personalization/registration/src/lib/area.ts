// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const personalizationArea: AreaRegistration = {
  path: 'personalization',
  isForStaff: true,
  domains: [
    'home',
    'audiences',
    'signals',
    'content-targeting',
    'recommendation-models',
    'affinities',
    'journeys-onsite',
    'triggered-messages',
    'consent-preferences',
    'a-b-tests',
    'personal-offers',
    'profiles',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'personalization',
    {
      home: ['lift-today', 'traffic-covered', 'conflicts'],
      audiences: ['growing-audiences', 'overlap', 'empty-audiences'],
      signals: ['strongest-signal', 'missing-data', 'consent-share'],
      'content-targeting': [
        'winning-variant',
        'unseen-variants',
        'expiring-targets',
      ],
      'recommendation-models': ['click-rate', 'cold-items', 'strategy-mix'],
      affinities: ['rising-interests', 'fading-interests', 'cross-sell'],
      'journeys-onsite': ['drop-off-step', 'people-inside', 'journey-revenue'],
      'triggered-messages': ['sent-today', 'fatigue-risk', 'top-trigger'],
      'consent-preferences': [
        'opt-in-trend',
        'purposes-missing',
        'expiring-consent',
      ],
      'a-b-tests': ['significant-results', 'running-tests', 'sample-progress'],
      'personal-offers': ['redeemed-today', 'spend-left', 'best-segment'],
      profiles: ['known-share', 'duplicate-profiles', 'recent-merges'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
