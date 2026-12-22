import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Tour, TourStep } from './tour';

describe(Tour, () => {
  it('goes from step to step until it is done', async () => {
    const { ended } = await startTour();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await screen.findByRole('dialog', { name: 'Sell' });
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(ended()).toBe('finished');
  });

  it('goes back', async () => {
    await startTour();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Back' }));

    await screen.findByRole('dialog', { name: 'Search' });
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();
  });

  it('is skipped with Escape and gives the focus back', async () => {
    const { ended } = await startTour();

    await userEvent.keyboard('{Escape}');

    await expect
      .poll(() => document.activeElement)
      .toBe(screen.getByRole('button', { name: 'Show me around' }));
    expect(ended()).toBe('skipped');
  });

  it('goes on when what a step is about is not on the page', async () => {
    const { steps } = await startTour();

    steps.set([{ heading: 'Bag', text: 'Empty.', target: '#nowhere' }]);

    await screen.findByRole('dialog', { name: 'Bag' });
  });
});

@Component({
  imports: [Tour],
  template: `
    <button id="search" (click)="open.set(true)">Show me around</button>
    <ds-tour
      nextLabel="Next"
      previousLabel="Back"
      doneLabel="Done"
      skipLabel="Skip"
      [steps]="steps()"
      [(open)]="open"
      (finished)="ended.set('finished')"
      (skipped)="ended.set('skipped')"
    />
  `,
})
class TourHost {
  protected readonly open = signal(false);
  readonly ended = signal<'finished' | 'skipped' | undefined>(undefined);
  readonly steps = signal<readonly TourStep[]>([
    { heading: 'Search', text: 'Find anything here.', target: '#search' },
    { heading: 'Sell', text: 'Or sell something.' },
  ]);
}

async function startTour() {
  const { componentInstance } = TestBed.createComponent(TourHost);
  await userEvent.click(
    await screen.findByRole('button', { name: 'Show me around' }),
  );
  await screen.findByRole('dialog', { name: 'Search' });
  return componentInstance;
}
