import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ContentsListWidget } from '../contents-list-widget/contents-list-widget';

describe(ContentsListWidget, () => {
  it('leads to the block with that heading', async () => {
    mountContentsList({ options: { headings: ['Sizes & fit'] } });

    expect(
      await screen.findByRole('link', { name: 'Sizes & fit' }),
    ).toHaveProperty('hash', '#sizes-fit');
  });

  it('says what matters', async () => {
    mountContentsList();

    expect((await screen.findAllByText('Good to know')).length).toBeGreaterThan(
      0,
    );
  });

  function mountContentsList(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ContentsListWidget);
  }
});
