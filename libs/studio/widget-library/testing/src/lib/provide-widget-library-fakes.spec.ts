import { TestBed } from '@angular/core/testing';
import { BuildingBlocks } from '@marketplace/studio/markets/data-access';
import {
  SettingsFake,
  provideWidgetLibraryFakes,
} from './provide-widget-library-fakes';

describe(provideWidgetLibraryFakes, () => {
  it('has a form for one of its widgets', async () => {
    TestBed.configureTestingModule({
      providers: [provideWidgetLibraryFakes()],
    });
    const blocks = TestBed.inject(BuildingBlocks);

    await expect(
      blocks.widgetSettings('listing/details/gallery'),
    ).resolves.toBe(SettingsFake);
    await expect(blocks.widgetSettings('purchase/bag/buy-box')).resolves.toBe(
      undefined,
    );
  });
});
