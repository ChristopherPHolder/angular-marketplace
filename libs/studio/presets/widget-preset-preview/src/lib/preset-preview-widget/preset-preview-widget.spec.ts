import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { PresetPreviewWidget } from './preset-preview-widget';

describe(PresetPreviewWidget, () => {
  it('shows the look being tried, and nothing else that is new', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideWidget({})],
    });
    TestBed.createComponent(PresetPreviewWidget);
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    const frame = screen.getByTitle<HTMLIFrameElement>('Preview of the market');
    const post = vi
      .spyOn(frame.contentWindow as Window, 'postMessage')
      .mockReturnValue();

    draft.edit({ name: 'Another', frame: 'side-menu' });

    await expect
      .poll(() => post.mock.calls.at(-1)?.[0])
      .toMatchObject({ changes: { frame: 'side-menu' } });
    expect(post.mock.calls.at(-1)?.[0]).not.toHaveProperty('changes.name');
  });
});
