import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fetchTokenBeforeWriting } from './first-write';

describe(fetchTokenBeforeWriting, () => {
  it('asks for a token once, before the first writes of a visit', () => {
    const { http, backend } = setUp();

    http.post('/api/markets/shoes/requests', {}).subscribe();
    http.post('/api/markets/shoes/offers', {}).subscribe();
    backend.expectOne('/api/session').flush(null);

    backend.expectOne('/api/markets/shoes/requests').flush({});
    backend.expectOne('/api/markets/shoes/offers').flush({});
  });

  it('writes at once when there is a token', () => {
    const { http, backend } = setUp('theme=dark; XSRF-TOKEN=abc');

    http.put('/api/markets/shoes/offers/1', {}).subscribe();

    backend.expectNone('/api/session');
    backend.expectOne('/api/markets/shoes/offers/1').flush({});
  });

  it('leaves reading, and other servers, alone', () => {
    const { http, backend } = setUp();

    http.get('/api/markets').subscribe();
    http.post('https://elsewhere.invalid/', {}).subscribe();

    backend.expectNone('/api/session');
    backend.expectOne('/api/markets').flush([]);
    backend.expectOne('https://elsewhere.invalid/').flush({});
  });

  it('tries anyway when there is no token to get', () => {
    const { http, backend } = setUp();

    http.post('/api/markets/shoes/requests', {}).subscribe();
    backend
      .expectOne('/api/session')
      .flush(null, { status: 503, statusText: 'Busy' });

    backend.expectOne('/api/markets/shoes/requests').flush({});
  });

  function setUp(cookie = '') {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([fetchTokenBeforeWriting])),
        provideHttpClientTesting(),
      ],
    });
    vi.spyOn(TestBed.inject(DOCUMENT), 'cookie', 'get').mockReturnValue(cookie);
    return {
      http: TestBed.inject(HttpClient),
      backend: TestBed.inject(HttpTestingController),
    };
  }
});
