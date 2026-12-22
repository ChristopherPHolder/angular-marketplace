import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLeadershipTeamOptions } from './leadership-team-options';

/** What the studio asks about “Leadership team”. */
export const leadershipTeamSettings = widgetSettings(
  readLeadershipTeamOptions,
  [
    { name: 'heading', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'long-text' },
    {
      name: 'leaders',
      label: 'People',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'role', label: 'What they do', type: 'text', required: true },
        { name: 'group', label: 'Group', type: 'text' },
        { name: 'about', label: 'About them', type: 'text', required: true },
        { name: 'since', label: 'Since', type: 'text' },
        { name: 'picture', label: 'Picture', type: 'text' },
        { name: 'topics', label: 'Topics', type: 'text', isList: true },
      ],
    },
  ],
);
