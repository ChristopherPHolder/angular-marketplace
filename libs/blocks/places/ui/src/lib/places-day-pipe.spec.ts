import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PlacesDayPipe } from './places-day-pipe';

describe(PlacesDayPipe, () => {
  it.each([
    ['en', 'May 20'],
    ['de', '20. Mai'],
  ])(
    'writes a day the way it is written in "%s"',
    async (language, written) => {
      TestBed.configureTestingModule({
        providers: [provideMarket({ language })],
      });
      TestBed.createComponent(Poster);

      expect(await screen.findByText(written)).toBeInstanceOf(HTMLElement);
    },
  );

  @Component({
    imports: [PlacesDayPipe],
    template: `<p>
      {{
        '2027-05-20T19:30:00Z' | placesDay: { day: 'numeric', month: 'long' }
      }}
    </p>`,
  })
  class Poster {}
});
