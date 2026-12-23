import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ExperimentResultWidget } from '../experiment-result-widget/experiment-result-widget';

describe(ExperimentResultWidget, () => {
  it('weighs all parts the same', async () => {
    mountExperimentResult();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('64');
  });

  it('says what matters', async () => {
    mountExperimentResult();

    expect((await screen.findAllByText('A fair match')).length).toBeGreaterThan(
      0,
    );
  });

  function mountExperimentResult(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ExperimentResultWidget);
  }
});
