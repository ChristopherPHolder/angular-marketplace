import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { GuideFinderWidget } from '../guide-finder-widget/guide-finder-widget';

describe(GuideFinderWidget, () => {
  it('numbers the steps in their order', async () => {
    mountGuideFinder();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Take what is agreed/);
  });

  it('says what matters', async () => {
    mountGuideFinder();

    expect(
      (await screen.findAllByText('Say what you need')).length,
    ).toBeGreaterThan(0);
  });

  function mountGuideFinder(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(GuideFinderWidget);
  }
});
