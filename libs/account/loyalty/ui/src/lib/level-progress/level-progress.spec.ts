import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { membershipOf } from '@marketplace/account/loyalty/util';
import { LevelProgress } from './level-progress';

const levels = [
  { name: 'Blue', from: 0, perks: [] },
  { name: 'Gold', from: 1500, perks: [] },
];

describe(LevelProgress, () => {
  it('says how much is missing', async () => {
    showProgress(300);

    const bar = await screen.findByRole('progressbar', {
      name: 'Way to the next level',
    });

    expect(bar.getAttribute('aria-valuetext')).toBe(
      '1,200 more points until “Gold”',
    );
  });

  it('has nothing to fill at the top', async () => {
    showProgress(1500);

    expect(await screen.findByText('Gold')).toBeTruthy();
    expect(screen.queryByRole('progressbar')).toBeNull();
  });

  function showProgress(earned: number) {
    TestBed.createComponent(LevelProgress, {
      bindings: [
        inputBinding('membership', () => membershipOf(earned, { levels })),
      ],
    });
  }
});
