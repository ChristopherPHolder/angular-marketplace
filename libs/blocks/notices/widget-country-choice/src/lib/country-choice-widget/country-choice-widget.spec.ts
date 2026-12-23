import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  NoticesSeed,
  provideNoticesFakes,
} from '@marketplace/blocks/notices/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { CountryChoiceWidget } from '../country-choice-widget/country-choice-widget';

describe(CountryChoiceWidget, () => {
  it('suggests where somebody seems to be from', async () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['es', 'en-IE']);
    mountCountryChoice();

    const link = await screen.findByRole('link', {
      name: /Your language.*España/s,
    });

    expect(link).toHaveProperty('href', 'https://example.com/es');
  });

  it('doesn’t guess where it can’t know', async () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['ja']);
    mountCountryChoice();

    expect(await screen.findAllByRole('link')).toHaveLength(4);
    expect(screen.queryByText('Your language')).toBeNull();
  });

  it('says what matters', async () => {
    mountCountryChoice();

    expect((await screen.findAllByText('Portugal')).length).toBeGreaterThan(0);
  });

  function mountCountryChoice({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: NoticesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNoticesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(CountryChoiceWidget);
  }
});
