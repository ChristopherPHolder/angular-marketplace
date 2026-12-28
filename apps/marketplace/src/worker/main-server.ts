/** What Angular's engine loads to draw a page: the app, and how to start it. */
export {
  ɵdestroyAngularServerApp,
  ɵextractRoutesAndCreateRouteTree,
  ɵgetOrCreateAngularServerApp,
} from '@angular/ssr';
export { default, streamingRenderer } from '../main.server';
