import { widgetSettings } from '@marketplace/core/widgets/util';
import {
  MOMENT_KINDS,
  WEEK_DAYS,
  readAWeekHereOptions,
} from './a-week-here-options';

/** What the studio asks about “A week here”. */
export const aWeekHereSettings = widgetSettings(readAWeekHereOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'moments',
    label: 'What people do in a week',
    type: 'rows',
    columns: [
      { name: 'person', label: 'Who', type: 'text', required: true },
      { name: 'role', label: 'As what', type: 'text' },
      {
        name: 'day',
        label: 'Day',
        type: 'text',
        required: true,
        options: WEEK_DAYS.map((day) => ({ value: day, label: day })),
      },
      { name: 'from', label: 'From', type: 'text', required: true },
      { name: 'to', label: 'To', type: 'text', required: true },
      { name: 'what', label: 'What', type: 'text', required: true },
      {
        name: 'kind',
        label: 'How',
        type: 'text',
        options: MOMENT_KINDS,
      },
    ],
  },
]);
