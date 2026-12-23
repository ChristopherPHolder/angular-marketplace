import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { Claim } from '@marketplace/entities/claim/model';
import { claimMother } from '@marketplace/entities/claim/testing';
import { provideDisputesFakes } from '@marketplace/operations/disputes/testing';
import { OpenDisputesWidget } from './open-disputes-widget';

const HOUR = 3_600_000;

const waiting = (subject: string, hours: number) =>
  claimMother.build({
    subject,
    status: 'escalated',
    answerBy: new Date(Date.now() + hours * HOUR).toISOString(),
  });

describe(OpenDisputesWidget, () => {
  it('shows what we have to decide, what can’t wait first', async () => {
    mountWidget([
      waiting('A corner is broken', 80),
      waiting('It never came', 3),
      claimMother.build({ subject: 'Theirs', status: 'waiting-for-seller' }),
    ]);

    await screen.findByRole('link', { name: 'It never came' });
    expect(subjects()).toEqual(['It never came', 'A corner is broken']);
  });

  it('leads to the others when there are more', async () => {
    mountWidget([waiting('One', 1), waiting('Two', 2)], {
      options: { howMany: 1 },
    });

    await expect(
      screen.findByRole('link', { name: 'All 2' }),
    ).resolves.toBeInstanceOf(HTMLElement);
    expect(subjects()).toEqual(['One', 'All 2']);
  });

  it('is happy when there is nothing to decide', async () => {
    mountWidget([]);

    await expect(
      screen.findByText(/Nothing to decide/),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  const subjects = () =>
    screen.getAllByRole('link').map((one) => one.textContent);

  function mountWidget(
    claims: readonly Claim[],
    placed: Partial<PlacedWidget> = {},
  ): void {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDisputesFakes({ claims }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(OpenDisputesWidget);
  }
});
