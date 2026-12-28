import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { provideFirstPictures } from './first-pictures';
import { noBackendWhileBuilding } from '@marketplace/shell/backend';
import { providePageParts } from '../server/page-parts';
import { askOwnServer } from '../server/own-address';

const serverConfig: ApplicationConfig = {
  providers: [
    // A market's configuration comes with every text of its language, which in
    // German and Spanish is more than the 1 MB Angular accepts by default.
    provideServerRendering(
      { maxResponseBodySize: 4 * 1024 * 1024 },
      withRoutes(serverRoutes),
    ),
    provideHttpClient(withInterceptors([noBackendWhileBuilding, askOwnServer])),
    provideFirstPictures(),
    providePageParts(),
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
