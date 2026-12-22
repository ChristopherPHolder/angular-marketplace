import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { WaysOnWidget } from './ways-on-widget';

describe(WaysOnWidget, () => {
  it('leads to every part of the site that is on', async () => {
    await openPage('/sneakers/company-site/home');

    expect(await readWays()).toEqual(['Who we are', 'Contact']);
    expect(screen.getAllByRole('link')[0]).toHaveProperty(
      'pathname',
      '/sneakers/company-site/about',
    );
  });

  it('doesn’t offer the page somebody is on', async () => {
    await openPage('/sneakers/company-site/about?from=home');

    expect(await readWays()).toEqual(['Contact']);
  });

  it('leaves no heading behind when there is nowhere to go', async () => {
    await openPage('/sneakers/company-site/about', ['company-site/about']);

    const heading = await screen.findByText('Get to know us');
    await expect.poll(() => heading.closest('[hidden]')).not.toBeNull();
  });

  async function readWays() {
    const links = await screen.findAllByRole('link');
    return links.map((link) => link.querySelector('strong')?.textContent);
  }

  async function openPage(
    address: string,
    modules = ['company-site/about', 'company-site/contact'],
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(
          marketMother.sneakers({
            modules,
          }),
        ),
        provideWidget({}),
        provideRouter([{ path: '**', component: SomePage }]),
      ],
    });
    await (await RouterTestingHarness.create()).navigateByUrl(address);
  }
});

@Component({
  selector: 'company-site-some-page',
  imports: [WaysOnWidget],
  template: `<company-site-ways-on-widget />`,
})
class SomePage {}
