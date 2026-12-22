import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { StepsWidget } from '../steps-widget/steps-widget';

describe(StepsWidget, () => {
  it('shows the picture of a step that has one', async () => {
    mountSteps({
      design: 'with-images',
      options: {
        steps: [
          {
            title: 'Pack',
            text: 'In a box.',
            picture: 'data:,',
            shows: 'A box',
          },
          { title: 'Send', text: 'Today.' },
        ],
      },
    });

    expect(await screen.findByAltText('A box')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });

  it.each(['numbered', 'with-images'])(
    'says what matters as “%s”',
    async (design) => {
      mountSteps({ design });

      expect(
        (await screen.findAllByText('Ask about it')).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountSteps(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(StepsWidget);
  }
});
