import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { CompanyTextPipe } from './company-text-pipe';
import { Part } from './part/part';
import { ReachablePipe } from './reachable-pipe';

describe(Part, () => {
  it('names the company in its heading', async () => {
    mountPart();

    expect(
      await screen.findByRole('region', { name: 'Why Tidewater exists' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says it in the words of the market', async () => {
    mountPart({ 'Why {company} exists': 'Warum es {company} gibt' });

    expect(
      await screen.findByRole('heading', { name: 'Warum es Tidewater gibt' }),
    ).toBeInstanceOf(HTMLElement);
  });
});

describe(ReachablePipe, () => {
  it('leaves out what the market switched off', async () => {
    mountPart();

    await screen.findByRole('heading');
    expect(
      screen.getAllByRole('listitem').map((one) => one.textContent),
    ).toEqual(['Start', 'Jobs', 'Elsewhere']);
  });
});

function mountPart(texts: Readonly<Record<string, string>> = {}) {
  TestBed.configureTestingModule({
    providers: [
      provideMarket({
        name: 'Tidewater',
        texts,
        modules: ['company-site/careers'],
      }),
    ],
  });
  TestBed.createComponent(WhyPart);
}

@Component({
  selector: 'company-site-why-part',
  imports: [CompanyTextPipe, Part, ReachablePipe],
  template: `<company-site-part heading="Why {company} exists">
    <ul>
      @for (place of places | reachable; track place.label) {
        <li>{{ place.label | companyText }}</li>
      }
    </ul>
  </company-site-part>`,
})
class WhyPart {
  protected readonly places = [
    { label: 'Start', path: '' },
    { label: 'Jobs', path: 'company-site/careers?team=design' },
    { label: 'Shares', path: 'company-site/investors' },
    { label: 'Elsewhere', path: 'https://example.com' },
  ];
}
