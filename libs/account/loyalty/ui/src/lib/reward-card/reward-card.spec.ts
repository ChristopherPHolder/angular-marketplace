import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RewardCard } from './reward-card';

describe(RewardCard, () => {
  it('asks once more before it takes points', async () => {
    const { wasTaken } = showCard(250);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take: A mug' }),
    );
    expect(await screen.findByText('You keep 50 points.')).toBeTruthy();
    expect(wasTaken()).toBe(false);

    await userEvent.click(screen.getByRole('button', { name: 'Yes, take it' }));
    expect(wasTaken()).toBe(true);
  });

  it('lets somebody think again', async () => {
    const { wasTaken } = showCard(250);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take: A mug' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Not now' }),
    );

    expect(
      await screen.findByRole('button', { name: 'Take: A mug' }),
    ).toBeTruthy();
    expect(wasTaken()).toBe(false);
  });

  it('says what is missing instead of a button that does nothing', async () => {
    showCard(120);

    expect(
      await screen.findByText('80 more points and it’s yours'),
    ).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  function showCard(balance: number) {
    const isAsking = signal(false);
    const wasTaken = signal(false);
    TestBed.createComponent(RewardCard, {
      bindings: [
        inputBinding('reward', () => ({
          id: 'mug',
          name: 'A mug',
          points: 200,
          kind: 'gift',
        })),
        inputBinding('balance', () => balance),
        inputBinding('isAsking', isAsking),
        outputBinding<boolean>('asked', (asks) => isAsking.set(asks)),
        outputBinding('taken', () => wasTaken.set(true)),
      ],
    });
    return { wasTaken };
  }
});
