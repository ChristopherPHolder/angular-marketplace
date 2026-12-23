import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  FraudSeed,
  fraudMother,
  provideFraudFakes,
} from '@marketplace/operations/fraud/testing';
import { RiskScoreWidget } from './risk-score-widget';

describe(RiskScoreWidget, () => {
  it('leads to the account that needs a look the most', async () => {
    mountWidget({
      files: [
        fraudMother.file({ name: 'Otto Lind', status: 'watched', score: 95 }),
        fraudMother.file({ name: 'Nia Holt', score: 80 }),
        fraudMother.file({ name: 'Ada Vale', score: 60 }),
      ],
    });

    await expect(
      screen.findByRole('link', { name: 'Nia Holt' }),
    ).resolves.toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('link', { name: 'All 2' })).toBeTruthy();
  });

  it('says so when nobody stands out', async () => {
    mountWidget({ files: [] });

    await expect(
      screen.findByText('Nobody stands out right now.'),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  function mountWidget(seed: FraudSeed): void {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({}),
        provideFraudFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(RiskScoreWidget);
  }
});
