import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { QuoteOptions } from '../quote-options';
import { QuoteSettings } from '../quote-settings/quote-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'The sentence': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ quote: 'Something of our own' });
  });

  function mountQuote(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(QuoteWidget);
  }

  function mountSettings(options: Partial<QuoteOptions>) {
    const optionsChange = vi.fn<(options: Partial<QuoteOptions>) => void>();
    TestBed.createComponent(QuoteSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
