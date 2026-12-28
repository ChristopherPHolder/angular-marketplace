import {
  BootstrapContext,
  bootstrapApplication,
} from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
  bootstrapApplication(App, config, context);

export default bootstrap;

/** Sends a page in parts. `renderingAsAsked()` finds it here, next to the app it draws. */
export { streamingRenderer } from '@push-based/ngstream-angular-cli/renderer';
