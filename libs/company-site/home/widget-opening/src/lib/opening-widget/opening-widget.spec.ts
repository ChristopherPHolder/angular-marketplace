import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { OpeningOptions } from '../opening-options';
import { OpeningWidget } from './opening-widget';

describe(OpeningWidget, () => {
  it('is the title of the page, in the name of the company', async () => {
    mountOpening({ options: { heading: 'Meet {company}' } });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Meet Tidewater' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('shows the picture instead of the large name', async () => {
    mountOpening({ options: { picture: 'data:,', shows: 'The harbour' } });

    expect(
      await screen.findByRole('img', { name: 'The harbour' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Tidewater')).toBeNull();
  });

  it('offers no way to what the market switched off', async () => {
    mountOpening({
      options: {
        links: [
          { label: 'See the jobs', path: 'company-site/careers' },
          { label: 'Buy shares', path: 'company-site/investors' },
        ],
      },
    });

    await screen.findByRole('link', { name: 'See the jobs' });
    expect(screen.queryByRole('link', { name: 'Buy shares' })).toBeNull();
  });

  function mountOpening(placed: Partial<PlacedWidget<OpeningOptions>>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater', modules: ['company-site/careers'] }),
        provideWidget(placed as Partial<PlacedWidget>),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(OpeningWidget);
  }
});
