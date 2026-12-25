import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGuideArticleOptions } from './guide-article-options';

/** What the studio asks about “Guide article”. */
export const guidearticleSettings = widgetSettings(readGuideArticleOptions, [
  { name: 'trail', label: 'With the way back above it', type: 'yes-no' },
  {
    name: 'share',
    label: 'Where to share it',
    type: 'choices',
    options: toOptions(['facebook', 'x', 'whatsapp']),
  },
  {
    name: 'summary',
    label: 'Start with what it says in short',
    type: 'yes-no',
  },
]);
