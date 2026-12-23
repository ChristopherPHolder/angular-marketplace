import { widgetSettings } from '@marketplace/core/widgets/util';
import { PAPERWORK_JOBS } from '@marketplace/services/paperwork/util';
import { readPaperworkChecklistOptions } from './paperwork-checklist-options';

/** What the studio asks about “Paperwork checklist”. */
export const paperworkChecklistSettings = widgetSettings(
  readPaperworkChecklistOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'job',
      label: 'What it is about',
      type: 'choice',
      options: PAPERWORK_JOBS.map(({ id, name }) => ({
        value: id,
        label: name,
      })),
    },
  ],
);
