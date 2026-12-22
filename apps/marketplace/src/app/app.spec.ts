import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';

describe('App', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: appConfig.providers }),
  );

  it.each([
    ['/', 'Boats'],
    ['/horses', 'Horses'],
    ['/checkout', 'Sign in'],
  ])('opens %s on the "%s" page', async (url, heading) => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe(heading);
  });
});
