import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MissingAnswersWidget } from '../missing-answers-widget/missing-answers-widget';

describe(MissingAnswersWidget, () => {
  it('counts what is there', async () => {
    mountMissingAnswers();

    expect(await screen.findByText('3 of 5')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMissingAnswers();

    expect((await screen.findAllByText('Tax number')).length).toBeGreaterThan(
      0,
    );
  });

  function mountMissingAnswers(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MissingAnswersWidget);
  }
});
