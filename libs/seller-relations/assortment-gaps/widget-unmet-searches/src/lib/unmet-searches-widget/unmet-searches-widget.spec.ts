import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UnmetSearchesWidget } from '../unmet-searches-widget/unmet-searches-widget';

describe(UnmetSearchesWidget, () => {
  it('starts with the largest', async () => {
    mountUnmetSearches();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(4);
    expect(rows[0].textContent).toContain('cargo trailer for bikes');
  });

  function mountUnmetSearches(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UnmetSearchesWidget);
  }
});
