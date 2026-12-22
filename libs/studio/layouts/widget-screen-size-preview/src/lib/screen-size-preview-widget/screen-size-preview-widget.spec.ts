import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { ScreenSizePreviewWidget } from './screen-size-preview-widget';

describe(ScreenSizePreviewWidget, () => {
  it('shows a phone and a large screen next to each other', async () => {
    await placeWidget();

    expect(await screen.findAllByTitle('Preview of the market')).toHaveLength(
      2,
    );
    expect(screen.getByText('Phone')).toBeTruthy();
  });

  async function placeWidget() {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes()],
    });
    TestBed.createComponent(ScreenSizePreviewWidget);
    const store = TestBed.inject(LayoutsStore);
    await expect.poll(() => store.isLoaded()).toBe(true);
  }
});
