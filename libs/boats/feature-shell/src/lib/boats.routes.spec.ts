import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { boatsRoutes } from './boats.routes';

describe('boatsRoutes', () => {
  it('opens on the listings', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(boatsRoutes)] });
    const harness = await RouterTestingHarness.create('/');
    const heading = harness.routeNativeElement?.querySelector('h1');
    expect(heading?.textContent).toBe('Boats');
  });
});
