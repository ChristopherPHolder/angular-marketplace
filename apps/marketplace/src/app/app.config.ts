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
} from '@angular/router';
import { withSpeculativeLinkPreloading } from '@rx-angular/speculative-link';
import { provideChunkedHydration } from '@rx-angular/template/hydrate';
import { streamHttpInterceptor } from '@push-based/ngstream-core';
import {
  provideActions,
  provideServerTools,
} from '@marketplace/core/actions/data-access';
import { provideApi } from '@marketplace/core/api/data-access';
import { provideSentInParts } from '@marketplace/core/api/util';
import { provideFields } from '@marketplace/core/catalog/data-access';
import {
  provideConfiguration,
  providePersonalisation,
} from '@marketplace/core/configuration/data-access';
import { provideConsent } from '@marketplace/core/consent/data-access';
import {
  ConsoleErrorReporter,
  provideErrorReporting,
} from '@marketplace/core/errors/data-access';
import { provideExperiments } from '@marketplace/core/experiments/data-access';
import { provideInteractions } from '@marketplace/core/interactions/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { provideLocalization } from '@marketplace/core/localization/data-access';
import {
  provideChosenMarket,
  provideScrolling,
} from '@marketplace/core/navigation/data-access';
import { provideNotifications } from '@marketplace/core/notifications/data-access';
import { provideOffline } from '@marketplace/core/offline/data-access';
import { providePageState } from '@marketplace/core/page-state/data-access';
import { provideRealtime } from '@marketplace/core/realtime/data-access';
import { provideMarketTitles } from '@marketplace/core/seo/data-access';
import { provideSession } from '@marketplace/core/session/data-access';
import { provideBrowserStorage } from '@marketplace/core/storage/data-access';
import { provideTheming } from '@marketplace/core/theming/data-access';
import { provideTracking } from '@marketplace/core/tracking/data-access';
import {
  MissingWidgetsOnce,
  provideWidgets,
} from '@marketplace/core/widgets/data-access';
import { fields } from '@marketplace/fields/registration';
import { withPageTransitions } from '@marketplace/interactions/changing-page';
import { provideWaiting } from '@marketplace/interactions/waiting';
import { layouts, loadLayoutOptions } from '@marketplace/layouts/registration';
import {
  ApiTextSource,
  LANGUAGES,
  answerRefusals,
  fetchTokenBeforeWriting,
  sendMarket,
} from '@marketplace/shell/backend';
import { provideNextPages } from '@marketplace/shell/areas';
import { providePreview } from '@marketplace/shell/preview';
import { provideBuildingBlocks } from '@marketplace/studio/markets/data-access';
import { appRoutes } from './app.routes';
import { areas } from './registry/areas';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(withEventReplay()),
    // After it: a page can arrive in parts, and hydrate as they do.
    provideSentInParts(),
    // A widget and a card after the other, so the page answers in between.
    provideChunkedHydration(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withPageTransitions(),
      withSpeculativeLinkPreloading(),
    ),
    provideChosenMarket(),
    provideScrolling(),
    provideNextPages(areas),
    providePageState(),
    provideMarketTitles(),

    // Before `provideApi()`, which adds its own to these and has the last word.
    provideHttpClient(
      withInterceptors([
        // First, with the address as the browser asks for it: by that the
        // server says which requests it makes already.
        streamHttpInterceptor,
        sendMarket,
        answerRefusals,
        fetchTokenBeforeWriting,
      ]),
    ),
    provideApi(),
    provideErrorReporting(),
    { provide: ConsoleErrorReporter, useClass: MissingWidgetsOnce },
    provideBrowserStorage(),
    provideConsent(),
    provideTracking(),
    provideSession(),
    provideRealtime(),
    provideNotifications(),
    provideOffline(),

    provideConfiguration(),
    providePersonalisation(),
    provideExperiments(),
    provideTheming(),
    provideLocalization(() => inject(ApiTextSource), LANGUAGES),
    provideInteractions(),
    provideWaiting(),
    providePreview(),

    // Everything a market can name in its configuration.
    provideLayouts(layouts),
    provideWidgets(areas.flatMap((area) => area.widgets)),
    provideFields(fields),
    provideActions(areas.flatMap((area) => area.actions)),
    provideServerTools(),
    provideBuildingBlocks({
      areas,
      loadShared: () =>
        import('./registry/shared-blocks').then((m) => m.sharedBlocks),
      loadLayoutOptions,
      languages: LANGUAGES.map(({ code, name }) => ({
        value: code,
        label: name,
      })),
    }),
  ],
};
