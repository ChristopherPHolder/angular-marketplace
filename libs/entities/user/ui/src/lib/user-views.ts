import { KindViews } from '@marketplace/core/kinds/util';
import { User, USER_KIND } from '@marketplace/entities/user/model';
import { UserHighlight } from './user-highlight/user-highlight';

/** What only people have, for the views and pages that all kinds share. */
export const USER_VIEWS: KindViews<User> = {
  kind: USER_KIND,
  highlight: UserHighlight,
};
