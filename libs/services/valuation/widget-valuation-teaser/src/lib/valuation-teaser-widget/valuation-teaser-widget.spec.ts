import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideValuationFakes } from '@marketplace/services/valuation/testing';
import { ValuationTeaserWidget } from './valuation-teaser-widget';

describe(ValuationTeaserWidget, () => {
  it('knows what half of the similar ones cost while somebody types', async () => {
    mountWidget({});

    await userEvent.type(await screen.findByRole('searchbox'), 'boat');

    // 800, 900, 1,000, 1,000, 1,100 and 1,200.
    expect(await screen.findByText(/€925\s+–\s+€1,075/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(linkTarget()).toBe('/wheels/services/valuation?words=boat');
  });

  it('is about the listing of the page, and doesn’t count it', async () => {
    mountWidget({ context: { listingId: 'demo:1' } });

    expect(await screen.findByText(/€900\s+–\s+€1,100/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('searchbox')).toBeNull();
    expect(linkTarget()).toBe('/wheels/services/valuation?listing=demo:1');
  });

  const linkTarget = () =>
    screen.getByRole('link', { name: 'Find your price' }).getAttribute('href');

  function mountWidget(use: Parameters<typeof provideWidget>[0]) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(use),
        provideValuationFakes(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(ValuationTeaserWidget);
  }
});
