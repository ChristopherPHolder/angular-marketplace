import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { CompanyPage } from './company-page';

const PAGE = 'company-site/about/about-us';

describe(CompanyPage, () => {
  it('shows what the market put on it', async () => {
    await openPage();

    expect(await screen.findByText('We sail')).toBeInstanceOf(HTMLElement);
  });

  it('tells search engines about the company behind the market', async () => {
    await openPage();

    await expect.poll(() => document.title).toBe('Who we are · Tidewater');
    expect(
      document.querySelector('meta[name=description]')?.getAttribute('content'),
    ).toBe('What Tidewater believes in.');
  });

  async function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'tidewater',
          name: 'Tidewater',
          pages: {
            [PAGE]: {
              template: 'story',
              slots: {
                main: [
                  { arrange: 'stack', widgets: [{ widget: 'a/b/words' }] },
                ],
              },
            },
          },
        }),
        provideWidgetRegistryFake(),
        provideTrackerFake(),
        { provide: LayoutRegistry, useValue: { find: () => undefined } },
        provideRouter(
          [
            {
              path: '',
              title: 'Who we are',
              data: { page: PAGE, description: 'What {company} believes in.' },
              component: CompanyPage,
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(WidgetRegistryFake).setWidgets({ 'a/b/words': Words });
    await RouterTestingHarness.create('/');
  }
});

@Component({ selector: 'company-site-words', template: 'We sail' })
class Words {}
