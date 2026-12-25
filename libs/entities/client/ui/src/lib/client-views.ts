import { KindViews } from '@marketplace/core/kinds/util';
import { Client, CLIENT_KIND } from '@marketplace/entities/client/model';
import { ClientHighlight } from './client-highlight/client-highlight';

/** What only clients have, for the views and pages that all kinds share. */
export const CLIENT_VIEWS: KindViews<Client> = {
  kind: CLIENT_KIND,
  highlight: ClientHighlight,
};
