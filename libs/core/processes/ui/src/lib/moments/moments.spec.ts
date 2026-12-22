import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Moments } from './moments';

describe(Moments, () => {
  it('puts them in order, and leaves out what isn’t known', async () => {
    mountMoments();

    await expect
      .poll(() =>
        screen.queryAllByRole('listitem').map((item) => item.textContent),
      )
      .toEqual([
        expect.stringContaining('Placed'),
        expect.stringContaining('Expected'),
        expect.stringContaining('Last day to return it'),
      ]);
  });

  it('marks the next one', async () => {
    mountMoments();

    const next = await screen.findByRole('listitem', { current: 'step' });

    expect(next.textContent).toContain('Expected');
  });

  function mountMoments() {
    TestBed.createComponent(Moments, {
      bindings: [
        inputBinding('moments', () => [
          { label: 'Last day to return it', at: '2999-02-01' },
          { label: 'Placed', at: '2026-01-04' },
          { label: 'Paid', at: undefined },
          { label: 'Expected', at: '2999-01-08' },
        ]),
      ],
    });
  }
});
