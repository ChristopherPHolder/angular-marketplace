import { Component, DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { appConfig } from './app.config';

describe('appConfig', () => {
  it('puts the title of a route into the words of the market', async () => {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideApiClientFake()],
    });
    TestBed.inject(ApiClientFake).onGet('session', null);
    const router = TestBed.inject(Router);
    router.resetConfig([{ path: 'sales', title: 'Sales', component: Sales }]);
    useMarket({
      name: 'Wohnhafen',
      language: 'de',
      texts: { Sales: 'Verkäufe' },
    });

    await router.navigateByUrl('/sales');

    expect(TestBed.inject(DOCUMENT).title).toBe('Verkäufe · Wohnhafen');
  });
});

@Component({ selector: 'mkt-sales', template: '' })
class Sales {}
