import { KindViews } from '@marketplace/core/kinds/util';
import { Project, PROJECT_KIND } from '@marketplace/entities/project/model';
import { ProjectHighlight } from './project-highlight/project-highlight';

/** What only projects have, for the views and pages that all kinds share. */
export const PROJECT_VIEWS: KindViews<Project> = {
  kind: PROJECT_KIND,
  highlight: ProjectHighlight,
};
