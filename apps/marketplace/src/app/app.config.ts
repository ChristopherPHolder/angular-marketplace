import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { provideActions } from '@marketplace/core/actions/data-access';
import { provideApi } from '@marketplace/core/api/data-access';
import { provideFields } from '@marketplace/core/catalog/data-access';
import { provideConfiguration } from '@marketplace/core/configuration/data-access';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideExperiments } from '@marketplace/core/experiments/data-access';
import { provideInteractions } from '@marketplace/core/interactions/data-access';
import {
  provideLayouts,
  provideScreenSize,
} from '@marketplace/core/layout/data-access';
import { provideLocalization } from '@marketplace/core/localization/data-access';
import { provideNotifications } from '@marketplace/core/notifications/data-access';
import { provideOffline } from '@marketplace/core/offline/data-access';
import { provideRealtime } from '@marketplace/core/realtime/data-access';
import { provideSession } from '@marketplace/core/session/data-access';
import { provideBrowserStorage } from '@marketplace/core/storage/data-access';
import { provideTheming } from '@marketplace/core/theming/data-access';
import { provideTracking } from '@marketplace/core/tracking/data-access';
import { provideWidgets } from '@marketplace/core/widgets/data-access';
import { playPageTransition } from '@marketplace/interactions/changing-page';
import { appRoutes } from './app.routes';
import { ApiTextSource } from './backend/api-text-source';
import { sendMarket } from './backend/market-header';
import { answerRefusals } from './backend/refusals';
import { actions } from './registry/actions';
import { fields } from './registry/fields';
import { layouts } from './registry/layouts';
import { widgets } from './registry/widgets';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(withEventReplay()),
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: playPageTransition,
      }),
    ),

    // Before `provideApi()`, which adds its own to these and has the last word.
    provideHttpClient(withInterceptors([sendMarket, answerRefusals])),
    provideApi(),
    provideErrorReporting(),
    provideBrowserStorage(),
    provideTracking(),
    provideSession(),
    provideRealtime(),
    provideNotifications(),
    provideOffline(),

    provideConfiguration(),
    provideTheming(),
    provideLocalization(() => inject(ApiTextSource)),
    provideExperiments(),
    provideInteractions(),
    provideScreenSize(),

    // Everything a market can name in its configuration.
    provideLayouts(layouts),
    provideWidgets(widgets),
    provideFields(fields),
    provideActions(actions),
  ],
};
