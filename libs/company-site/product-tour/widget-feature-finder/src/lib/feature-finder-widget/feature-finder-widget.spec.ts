import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ProductTourSeed,
  provideProductTourFakes,
} from '@marketplace/company-site/product-tour/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FeatureFinderWidget } from '../feature-finder-widget/feature-finder-widget';

describe(FeatureFinderWidget, () => {
  it('ends with advice', async () => {
    mountFeatureFinder();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Single things' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Just me' }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'Speed' }));

    expect((await screen.findByRole('status')).textContent).toContain(
      'Start with listings',
    );
  });

  it('advises something else to who answers otherwise', async () => {
    mountFeatureFinder();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Services' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'A whole team' }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'Reach' }));

    expect((await screen.findByRole('status')).textContent).toContain(
      'Automate it',
    );
  });

  it('says what matters', async () => {
    mountFeatureFinder();

    expect(
      (await screen.findAllByText('What do you sell?', { selector: 'h3' }))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountFeatureFinder({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ProductTourSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProductTourFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(FeatureFinderWidget);
  }
});
