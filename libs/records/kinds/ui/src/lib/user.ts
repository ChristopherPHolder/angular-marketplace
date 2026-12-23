import {
  UserCard,
  UserHighlight,
  UserInspector,
  UserLabel,
  UserRow,
  UserTile,
  UserWays,
} from '@marketplace/entities/user/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws people. */
export const userViews: RecordViews = {
  input: 'user',
  inputs: 'users',
  ways: UserWays,
  row: UserRow,
  card: UserCard,
  label: UserLabel,
  inspector: UserInspector,
  looks: [UserLabel, UserHighlight, UserCard, UserTile],
};
