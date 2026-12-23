import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Turns } from './turns';

describe(Turns, () => {
  // With real time, a slow machine moves on before the test looks.
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it('moves on by itself, and starts again after the last', async () => {
    mountTurns();

    await seconds(6.5);
    expect(whoseTurn()).toBe('2 of 3');
    await seconds(6);
    expect(whoseTurn()).toBe('3 of 3');
    await seconds(6);
    expect(whoseTurn()).toBe('1 of 3');
  });

  it('waits while somebody is in it', async () => {
    mountTurns();
    screen.getByRole('button').focus();
    const before = whoseTurn();

    await seconds(8);

    expect(whoseTurn()).toBe(before);
  });

  it('leaves moving to people who asked for less of it', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    onTestFinished(() => void vi.unstubAllGlobals());
    mountTurns();

    await seconds(8);

    expect(whoseTurn()).toBe('1 of 3');
  });

  it('stops and goes on when somebody asks for it', async () => {
    const turns = mountTurns();
    turns.toggle();
    const before = whoseTurn();

    await seconds(8);
    expect(whoseTurn()).toBe(before);

    turns.toggle();
    await seconds(6.5);
    expect(whoseTurn()).not.toBe(before);
  });

  const seconds = (count: number) => vi.advanceTimersByTimeAsync(count * 1000);
  const whoseTurn = () => screen.getByRole('button').textContent?.trim();

  function mountTurns() {
    const quotes = TestBed.createComponent(Quotes);
    quotes.detectChanges();
    return quotes.componentInstance.turns();
  }

  @Component({
    imports: [Turns],
    template: `<div dsTurns #turns="turns" [count]="3" [seconds]="6">
      <button type="button">{{ turns.at() + 1 }} of 3</button>
    </div>`,
  })
  class Quotes {
    readonly turns = viewChild.required(Turns);
  }
});
