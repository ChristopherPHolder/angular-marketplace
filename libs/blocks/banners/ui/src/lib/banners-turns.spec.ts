import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { BannersTurns } from './banners-turns';

describe(BannersTurns, () => {
  it('moves on by itself, and starts again after the last', async () => {
    mountTurns();

    await expect.poll(whoseTurn).toBe('2 of 3');
    await expect.poll(whoseTurn).toBe('3 of 3');
    await expect.poll(whoseTurn).toBe('1 of 3');
  });

  it('waits while somebody is in it', async () => {
    mountTurns();
    screen.getByRole('button').focus();
    const before = whoseTurn();

    await new Promise((resolve) => setTimeout(resolve, 60));

    expect(whoseTurn()).toBe(before);
  });

  it('leaves moving to people who asked for less of it', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    onTestFinished(() => void vi.unstubAllGlobals());
    mountTurns();

    await new Promise((resolve) => setTimeout(resolve, 60));

    expect(whoseTurn()).toBe('1 of 3');
  });

  const whoseTurn = () => screen.getByRole('button').textContent?.trim();

  function mountTurns() {
    TestBed.createComponent(Quotes).detectChanges();
  }

  @Component({
    imports: [BannersTurns],
    template: `<div
      blocksBannersTurns
      #turns="turns"
      [count]="3"
      [seconds]="0.02"
    >
      <button type="button">{{ turns.at() + 1 }} of 3</button>
    </div>`,
  })
  class Quotes {}
});
