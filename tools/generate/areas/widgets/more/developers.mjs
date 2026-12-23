/** `developers`: what somebody who builds on the market wants to see first. */
import { form } from '../../families/asking.mjs';
import { collection } from '../../families/collection.mjs';

export default {
  'home/requests-today': collection({
    entity: 'api-request',
    doc: 'The latest calls to the interface.',
    title: 'Latest requests',
    empty: 'No requests yet',
    sort: '-at',
  }),
  'api-explorer/try-a-request': form({
    doc: 'Sends a call to try the interface out.',
    title: 'Try a request',
    text: 'Calls in the sandbox change nothing for real.',
    free: true,
    fields: ['method:Method:choice:GET/POST/PUT/DELETE!', 'path:Path:text!'],
    submit: 'Send request',
    done: 'The request was sent',
  }),
  'webhooks/failed-webhooks': collection({
    entity: 'webhook',
    doc: 'The webhooks that no longer arrive.',
    title: 'Failing webhooks',
    empty: 'Every webhook arrives',
    sort: '-createdAt',
    filters: "status: 'failing'",
    with: "status: 'failing'",
  }),
  'request-log/error-rate': collection({
    entity: 'api-request',
    doc: 'The calls that took longest to answer.',
    title: 'Slowest requests',
    empty: 'No requests yet',
    sort: '-milliseconds',
  }),
  'app-store/featured-apps': collection({
    entity: 'app',
    doc: 'Apps others have found useful.',
    title: 'Featured apps',
    empty: 'No apps yet',
    filters: "status: 'live'",
    with: "status: 'live'",
    sort: '-installs',
  }),
  'installed-apps/app-updates': collection({
    entity: 'installed-app',
    doc: 'Apps that ask for something new.',
    title: 'Apps waiting for you',
    empty: 'No app asks for anything',
    filters: "status: 'asks'",
    with: "status: 'asks'",
  }),
};
