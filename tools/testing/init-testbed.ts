import { NgModule } from '@angular/core';
import {
  getTestBed,
  ɵgetCleanupHook as cleanupHook,
} from '@angular/core/testing';
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from '@angular/platform-browser/testing';
import { NoPreloading, PreloadingStrategy } from '@angular/router';
import { afterEach, beforeEach } from 'vitest';

// What `@angular/build:unit-test` did for us: reset TestBed around every test,
// and fail a test whose template names something that isn't there.
beforeEach(cleanupHook(false));
afterEach(cleanupHook(true));

/**
 * `[speculativeLink]` doesn't start without a way to prepare pages, which the
 * app sets up with its router. A test of a card has no pages to prepare.
 */
@NgModule({
  providers: [{ provide: PreloadingStrategy, useExisting: NoPreloading }],
})
class NothingPrepared {}

getTestBed().initTestEnvironment(
  [BrowserTestingModule, NothingPrepared],
  platformBrowserTesting(),
  { errorOnUnknownElements: true, errorOnUnknownProperties: true },
);
