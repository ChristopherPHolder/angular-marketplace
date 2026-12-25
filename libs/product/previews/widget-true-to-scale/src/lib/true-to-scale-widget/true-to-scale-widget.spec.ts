import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { providePreviewsFakes } from '@marketplace/product/previews/testing';
import { TrueToScaleWidget } from '../true-to-scale-widget/true-to-scale-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'true-sizes': ['This one | 80 | 110', 'The next size up | 100 | 130'],
  },
});

describe(TrueToScaleWidget, () => {
  it('says how large everything is', async () => {
    mountTrueToScale();

    expect(
      await screen.findByText('80 × 110 cm', { exact: false }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws everything to the same scale', async () => {
    mountTrueToScale();
    await screen.findAllByRole('listitem');

    const known = document.querySelector<HTMLElement>('.known');
    const thing = document.querySelector<HTMLElement>('.thing');
    const share =
      Number.parseFloat(thing?.style.blockSize ?? '') /
      Number.parseFloat(known?.style.blockSize ?? '');
    expect(share).toBeCloseTo(110 / 90, 2);
  });

  function mountTrueToScale(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePreviewsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TrueToScaleWidget);
  }
});
