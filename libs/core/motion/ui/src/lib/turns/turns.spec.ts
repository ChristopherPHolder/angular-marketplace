import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Turns } from './turns';

describe(Turns, () => {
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

  it('stops and goes on when somebody asks for it', async () => {
    const turns = mountTurns();
    turns.toggle();
    const before = whoseTurn();

    await new Promise((resolve) => setTimeout(resolve, 60));
    expect(whoseTurn()).toBe(before);

    turns.toggle();
    await expect.poll(whoseTurn).not.toBe(before);
  });

  const whoseTurn = () => screen.getByRole('button').textContent?.trim();

  function mountTurns() {
    const quotes = TestBed.createComponent(Quotes);
    quotes.detectChanges();
    return quotes.componentInstance.turns();
  }

  @Component({
    imports: [Turns],
    template: `<div coreTurns #turns="turns" [count]="3" [seconds]="0.02">
      <button type="button">{{ turns.at() + 1 }} of 3</button>
    </div>`,
  })
  class Quotes {
    readonly turns = viewChild.required(Turns);
  }
});
