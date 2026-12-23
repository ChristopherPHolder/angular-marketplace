import {
  RoleCard,
  RoleHighlight,
  RoleInspector,
  RoleLabel,
  RoleRow,
  RoleTile,
  RoleWays,
} from '@marketplace/entities/role/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws roles. */
export const roleViews: RecordViews = {
  input: 'role',
  inputs: 'roles',
  ways: RoleWays,
  row: RoleRow,
  card: RoleCard,
  label: RoleLabel,
  inspector: RoleInspector,
  looks: [RoleLabel, RoleHighlight, RoleCard, RoleTile],
};
