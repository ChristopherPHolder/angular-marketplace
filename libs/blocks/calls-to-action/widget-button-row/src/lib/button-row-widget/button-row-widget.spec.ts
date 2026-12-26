import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ButtonRowWidget } from '../button-row-widget/button-row-widget';

describe(ButtonRowWidget, () => {
  it('leads into the market', async () => {
    mountButtonRow({
      options: {
        buttons: [{ label: 'Sell something', link: 'selling/overview' }],
      },
    });

    const link = await screen.findByRole('link', { name: 'Sell something' });
    await expect
      .poll(() => link)
      .toHaveProperty(
        'pathname',
        expect.stringMatching(/\/selling\/overview$/),
      );
  });

  function mountButtonRow(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ButtonRowWidget);
  }
});
