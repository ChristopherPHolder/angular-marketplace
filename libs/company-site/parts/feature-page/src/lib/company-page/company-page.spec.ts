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
import { injectWidget } from '@marketplace/core/widgets/util';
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

  it('tells its widgets which one it is about, and lets them describe it', async () => {
    await openPage({ path: 'jobs/:id', about: 'jobId' }, '/jobs/demo:7');

    expect(await screen.findByText('About demo:7')).toBeInstanceOf(HTMLElement);
    // Only what the route says, until the widget knows more.
    expect(document.title).toBe('Who we are');
  });

  async function openPage({ path = '', about = '' } = {}, address = '/') {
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
              path,
              title: 'Who we are',
              data: {
                page: PAGE,
                description: 'What {company} believes in.',
                ...(about && { about }),
              },
              component: CompanyPage,
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(WidgetRegistryFake).setWidgets({ 'a/b/words': Words });
    await RouterTestingHarness.create(address);
  }
});

@Component({
  selector: 'company-site-words',
  template: `We sail
    <p>About {{ job }}</p>`,
})
class Words {
  protected readonly job = injectWidget().context['jobId'];
}
