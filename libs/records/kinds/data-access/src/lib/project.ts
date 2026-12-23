import {
  ProjectLoader,
  ProjectRepository,
} from '@marketplace/entities/project/data-access';
import {
  PROJECT_STATUSES,
  Project,
  projectTitle,
} from '@marketplace/entities/project/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load projects, and what is worth knowing about each. */
export const projectData = recordData<Project>({
  loader: ProjectLoader,
  repository: ProjectRepository,
  label: 'Project',
  failed: 'We couldn’t load the projects',
  titleOf: projectTitle,
  sort: 'dueAt',
  statuses: PROJECT_STATUSES,
  choices: { status: PROJECT_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'budget', label: 'Budget', kind: 'money' },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
  ],
});
