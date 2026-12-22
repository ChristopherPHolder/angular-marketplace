import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { ScreenSizePreviewWidget } from './screen-size-preview-widget';

describe(ScreenSizePreviewWidget, () => {
  it('shows a phone and a large screen next to each other', async () => {
    await placeWidget({});

    expect(await screen.findAllByTitle('Preview of the market')).toHaveLength(
      2,
    );
    expect(screen.queryByRole('radio')).toBeNull();
  });

  it('shows one at a time where there is less space', async () => {
    await placeWidget({
      design: 'one-at-a-time',
      options: { startWith: 'desktop' },
    });
    await screen.findByText('Large screen', { selector: 'figcaption' });

    await userEvent.click(screen.getByRole('radio', { name: 'Phone' }));

    await screen.findByText('Phone', { selector: 'figcaption' });
    expect(screen.getAllByTitle('Preview of the market')).toHaveLength(1);
  });

  async function placeWidget(placed: object) {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes(), provideWidget(placed)],
    });
    TestBed.createComponent(ScreenSizePreviewWidget);
    const store = TestBed.inject(LayoutsStore);
    await expect.poll(() => store.isLoaded()).toBe(true);
  }
});
