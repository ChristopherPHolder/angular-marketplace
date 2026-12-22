import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { QuoteWidget } from '../quote-widget/quote-widget';

describe(QuoteWidget, () => {
  it.each(['large', 'with-portrait'])(
    'says who said it as “%s”',
    async (design) => {
      mountQuote({
        design,
        options: {
          quote: 'It still runs.',
          author: 'Ida Fenwick',
          about: 'Repairs clocks',
          picture: 'data:,',
        },
      });

      expect(await screen.findByText('Ida Fenwick')).toBeInstanceOf(
        HTMLElement,
      );
      expect(screen.getByText('Repairs clocks')).toBeInstanceOf(HTMLElement);
    },
  );

  it.each(['large', 'with-portrait'])(
    'says what matters as “%s”',
    async (design) => {
      mountQuote({ design });

      expect(
        (await screen.findAllByText('Good things deserve a second look.'))
          .length,
      ).toBeGreaterThan(0);
    },
  );

  function mountQuote(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(QuoteWidget);
  }
});
