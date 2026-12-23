import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { noBackendWhileBuilding } from '@marketplace/shell/backend';
import { askOwnServer } from '../server/own-address';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    provideHttpClient(withInterceptors([noBackendWhileBuilding, askOwnServer])),
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
