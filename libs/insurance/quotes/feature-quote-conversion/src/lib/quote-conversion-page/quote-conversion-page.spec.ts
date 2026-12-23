import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Cover, coverTitle } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import {
  QuotesSeed,
  provideQuotesFakes,
} from '@marketplace/insurance/quotes/testing';
import { QuoteConversionPage } from '../quote-conversion-page/quote-conversion-page';

describe(QuoteConversionPage, () => {
  it('shows the newest', async () => {
    openPage({ covers: [coverMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          coverTitle(coverMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ covers: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(coverTitle(coverMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Cover quotes/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/insurance/quotes');
  });

  function openPage(seed: QuotesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideQuotesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CoverRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(QuoteConversionPage);
    return fake;
  }
});
