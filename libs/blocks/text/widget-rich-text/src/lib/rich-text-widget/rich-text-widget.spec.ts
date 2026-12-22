import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RichTextWidget } from '../rich-text-widget/rich-text-widget';

describe(RichTextWidget, () => {
  it('says what matters', async () => {
    mountRichText();

    expect(
      (await screen.findAllByText('Look at all the pictures')).length,
    ).toBeGreaterThan(0);
  });

  function mountRichText(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(RichTextWidget);
  }
});
