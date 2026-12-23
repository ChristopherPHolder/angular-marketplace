import { Component, Type, reflectComponentType } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Modules } from '@marketplace/core/modules/util';
import { routes } from './routes';

describe('routes of company-site/applications', () => {
  it('has a page behind every address', async () => {
    const pages = await Promise.all(
      (routes[0].children ?? []).map(async ({ path = '', loadComponent }) => {
        const page = (await loadComponent?.()) as Type<unknown>;
        return [path, reflectComponentType(page)?.selector];
      }),
    );

    expect(Object.fromEntries(pages)).toEqual({
      '': 'company-site-applicants-page',
      'applicant/:id': 'company-site-applicant-page',
      'hiring-board': 'company-site-hiring-board-page',
      vacancies: 'company-site-vacancies-page',
      'vacancy/:id': 'company-site-vacancy-page',
    });
  });

  it('has nothing where the market switched it off', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: Modules, useValue: { isOn: () => false } },
        provideRouter([...routes, { path: '**', component: NothingHere }]),
      ],
    });
    await RouterTestingHarness.create('/');

    expect(await screen.findByText('Nothing here')).toBeInstanceOf(HTMLElement);
  });
});

@Component({ selector: 'company-site-nothing-here', template: 'Nothing here' })
class NothingHere {}
