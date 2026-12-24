/** What `@angular/build:unit-test` does before any test. */
import {
  getTestBed,
  ɵgetCleanupHook as cleanupHook,
} from '@angular/core/testing';
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from '@angular/platform-browser/testing';
import { afterEach, beforeEach } from 'vitest';

beforeEach(cleanupHook(false));
afterEach(cleanupHook(true));

getTestBed().initTestEnvironment(
  BrowserTestingModule,
  platformBrowserTesting(),
  { errorOnUnknownElements: true, errorOnUnknownProperties: true },
);
