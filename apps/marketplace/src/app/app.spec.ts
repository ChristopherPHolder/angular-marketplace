import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { appRoutes } from './app.routes';

describe('routes', () => {
  it('opens the start page', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(appRoutes)] });

    await expect(RouterTestingHarness.create('/')).resolves.toBeDefined();
  });
});
