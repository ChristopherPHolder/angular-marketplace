import { TestBed } from '@angular/core/testing';
import { BuildingBlocks } from '@marketplace/studio/markets/data-access';
import {
  gallerySettingsFake,
  provideWidgetLibraryFakes,
} from './provide-widget-library-fakes';

describe(provideWidgetLibraryFakes, () => {
  it('knows what can be chosen about one of its widgets', async () => {
    TestBed.configureTestingModule({
      providers: [provideWidgetLibraryFakes()],
    });
    const blocks = TestBed.inject(BuildingBlocks);

    await expect(
      blocks.widgetSettings('listing/details/gallery'),
    ).resolves.toBe(gallerySettingsFake);
    await expect(blocks.widgetSettings('purchase/bag/buy-box')).resolves.toBe(
      undefined,
    );
  });
});
