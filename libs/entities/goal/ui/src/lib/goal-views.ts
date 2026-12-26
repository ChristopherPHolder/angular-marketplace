import { KindViews } from '@marketplace/core/kinds/util';
import { Goal, GOAL_KIND } from '@marketplace/entities/goal/model';
import { GoalHighlight } from './goal-highlight/goal-highlight';

/** What only goals have, for the views and pages that all kinds share. */
export const GOAL_VIEWS: KindViews<Goal> = {
  kind: GOAL_KIND,
  highlight: GoalHighlight,
};
