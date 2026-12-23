import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RunDurationWidget } from '../run-duration-widget/run-duration-widget';

describe(RunDurationWidget, () => {
  it('numbers the steps in their order', async () => {
    mountRunDuration();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(4);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Calculate/);
  });

  it('says what matters', async () => {
    mountRunDuration();

    expect((await screen.findAllByText('Collect')).length).toBeGreaterThan(0);
  });

  function mountRunDuration(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RunDurationWidget);
  }
});
