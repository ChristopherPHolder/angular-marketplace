import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { InteractionPreviewWidget } from './interaction-preview-widget';

describe(InteractionPreviewWidget, () => {
  it('shows the real market with nothing but other interactions', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideWidget({})],
    });
    TestBed.createComponent(InteractionPreviewWidget);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    const frame = screen.getByTitle<HTMLIFrameElement>('Preview of the market');
    const post = vi
      .spyOn(frame.contentWindow as Window, 'postMessage')
      .mockReturnValue();

    draft.edit({ name: 'Another', interactions: { scrolling: 'snap' } });

    await expect
      .poll(() => post.mock.calls.at(-1)?.[0])
      .toMatchObject({ changes: { interactions: { scrolling: 'snap' } } });
    expect(post.mock.calls.at(-1)?.[0]).not.toHaveProperty('changes.name');
  });
});
