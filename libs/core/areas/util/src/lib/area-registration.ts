import { Routes } from '@angular/router';
import { ActionDefinition } from '@marketplace/core/actions/util';
import { WidgetDefinition } from '@marketplace/core/widgets/util';
import { AreaBlocks } from './area-blocks';

/**
 * What a part of the business, such as `listing`, brings along. All of it is in
 * the first download, so it only has names, and says where the rest is.
 */
export interface AreaRegistration {
  /** Its name, which is also its address in every market. */
  readonly path: string;
  /** Has the app's own look instead of the market's, and a menu of its own. */
  readonly isForStaff: boolean;
  /** Its domains for everybody all the same. They look like the rest of the market. */
  readonly forVisitors?: readonly string[];
  /** Its domains with pages, such as `details`. None if it only has widgets. */
  readonly domains: readonly string[];
  /** The routes of those domains, for somebody who goes there. */
  readonly load: () => Promise<Routes>;
  readonly widgets: readonly WidgetDefinition[];
  readonly actions: readonly ActionDefinition[];
  /** Only the studio asks for it. */
  readonly loadBlocks: () => Promise<AreaBlocks>;
}
