import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FeeEstimatorSeed,
  provideFeeEstimatorFakes,
} from '@marketplace/seller-success/fee-estimator/testing';
import { FeePreviewWidget } from '../fee-preview-widget/fee-preview-widget';

describe(FeePreviewWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountFeePreview();
    const slider = await screen.findByRole('slider', { name: 'Sale price' });
    const result = () =>
      screen.getByText('Our fee').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '100000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountFeePreview({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: FeeEstimatorSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFeeEstimatorFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FeePreviewWidget);
  }
});
