import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BundlesSeed,
  provideBundlesFakes,
} from '@marketplace/quoting/bundles/testing';
import { BundleSavingsWidget } from '../bundle-savings-widget/bundle-savings-widget';

describe(BundleSavingsWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountBundleSavings();
    const slider = await screen.findByRole('slider', {
      name: 'Price if bought one by one',
    });
    const result = () =>
      screen.getByText('You save').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '100000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountBundleSavings({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BundlesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBundlesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BundleSavingsWidget);
  }
});
