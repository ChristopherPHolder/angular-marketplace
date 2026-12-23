import {
  ProjectCard,
  ProjectHighlight,
  ProjectInspector,
  ProjectLabel,
  ProjectRow,
  ProjectTile,
  ProjectWays,
} from '@marketplace/entities/project/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws projects. */
export const projectViews: RecordViews = {
  input: 'project',
  inputs: 'projects',
  ways: ProjectWays,
  row: ProjectRow,
  card: ProjectCard,
  label: ProjectLabel,
  inspector: ProjectInspector,
  looks: [ProjectLabel, ProjectHighlight, ProjectCard, ProjectTile],
};
