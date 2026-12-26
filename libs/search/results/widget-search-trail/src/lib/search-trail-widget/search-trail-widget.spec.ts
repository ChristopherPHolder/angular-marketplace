import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { answerSearch } from '@marketplace/core/search/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { SearchTrailWidget } from './search-trail-widget';

describe(SearchTrailWidget, () => {
  it('ends with the kind somebody is looking for', async () => {
    mountTrail();
    await TestBed.inject(Router).navigateByUrl('/?f.type=bike');

    await expect
      .poll(() => document.querySelector('[aria-current]')?.textContent)
      .toBe('Bicycles');
    expect(
      screen.getAllByRole('link').map((link) => link.getAttribute('href')),
    ).toEqual(['/wheels', '/wheels/search/results']);
  });

  it('ends with all results otherwise', async () => {
    mountTrail();

    await expect
      .poll(() => document.querySelector('[aria-current]')?.textContent)
      .toBe('What we have');
  });

  function mountTrail() {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options: { results: 'What we have' } }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    useMarket({
      market: 'wheels',
      catalog: { bike: { label: 'Bicycles', attributes: [] } },
    });
    TestBed.inject(ApiClientFake).onGet(
      'markets/wheels/search',
      answerSearch([]),
    );
    TestBed.createComponent(SearchTrailWidget);
  }
});
