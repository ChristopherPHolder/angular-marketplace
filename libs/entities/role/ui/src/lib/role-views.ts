import { KindViews } from '@marketplace/core/kinds/util';
import { Role, ROLE_KIND } from '@marketplace/entities/role/model';
import { RoleHighlight } from './role-highlight/role-highlight';

/** What only roles have, for the views and pages that all kinds share. */
export const ROLE_VIEWS: KindViews<Role> = {
  kind: ROLE_KIND,
  highlight: RoleHighlight,
};
