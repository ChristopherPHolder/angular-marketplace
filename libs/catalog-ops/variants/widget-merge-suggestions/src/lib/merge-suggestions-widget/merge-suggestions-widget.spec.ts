import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MergeSuggestionsWidget } from '../merge-suggestions-widget/merge-suggestions-widget';

describe(MergeSuggestionsWidget, () => {
  it('numbers the steps in their order', async () => {
    mountMergeSuggestions();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Keep/);
  });

  it('says what matters', async () => {
    mountMergeSuggestions();

    expect((await screen.findAllByText('Compare')).length).toBeGreaterThan(0);
  });

  function mountMergeSuggestions(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MergeSuggestionsWidget);
  }
});
