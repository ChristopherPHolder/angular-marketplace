import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { WaitingChoice } from '../waiting';
import { Waiting } from './waiting';

describe(Waiting, () => {
  it('shows nothing for a quick answer, but tells screen readers', async () => {
    const { loading, readHistory } = await mountPage('skeleton');

    loading.set(true);
    await vi.advanceTimersByTimeAsync(150);
    expect(getRegion().ariaBusy).toBe('true');
    loading.set(false);
    await vi.advanceTimersByTimeAsync(1000);

    expect(readHistory()).toEqual(['nothing']);
  });

  it('stays for a moment once it shows', async () => {
    const { loading } = await mountPage('skeleton');
    loading.set(true);
    await vi.advanceTimersByTimeAsync(300);
    expect(readPage()).toBe('skeleton');

    loading.set(false);
    await vi.advanceTimersByTimeAsync(200);
    expect(readPage()).toBe('skeleton');

    await vi.advanceTimersByTimeAsync(250);
    expect(readPage()).toBe('nothing');
  });

  it('does not blink when the next thing loads right away', async () => {
    const { loading, readHistory } = await mountPage('spinner');
    loading.set(true);
    await vi.advanceTimersByTimeAsync(300);

    loading.set(false);
    await vi.advanceTimersByTimeAsync(50);
    loading.set(true);
    await vi.advanceTimersByTimeAsync(2000);

    expect(readHistory()).toEqual(['nothing', 'spinner']);
  });

  it('shows only what is possible here', async () => {
    const { loading, hasShape } = await mountPage('blurred-preview');
    loading.set(true);
    await vi.advanceTimersByTimeAsync(300);
    expect(readPage()).toBe('skeleton');

    hasShape.set(false);
    await vi.advanceTimersByTimeAsync(50);
    expect(readPage()).toBe('spinner');
  });

  it('always makes progress and never claims to be done', async () => {
    const { loading } = await mountPage('progress-bar');
    loading.set(true);
    await vi.advanceTimersByTimeAsync(1000);
    expect(readProgress()).toBeGreaterThan(40);
    expect(readProgress()).toBeLessThan(80);

    await vi.advanceTimersByTimeAsync(60_000);
    expect(readProgress()).toBe(95);
  });

  const getRegion = () => screen.getByRole('region');
  const readPage = () => screen.getByRole('status').textContent;
  const readProgress = () => Number(screen.getByRole('note').textContent);

  async function mountPage(choice: WaitingChoice) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const loading = signal(false);
    const hasShape = signal(true);
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('loading', loading),
        inputBinding('hasShape', hasShape),
      ],
    });
    await vi.advanceTimersByTimeAsync(20);
    const history = [readPage()];
    const observer = new MutationObserver(() => history.push(readPage()));
    observer.observe(screen.getByRole('status'), {
      characterData: true,
      subtree: true,
    });
    onTestFinished(() => observer.disconnect());
    return { loading, hasShape, readHistory: () => history };
  }
});

@Component({
  selector: 'interaction-page',
  imports: [Waiting],
  template: `<section
    aria-label="Listings"
    [interactionWaiting]="loading()"
    [choice]="choice()"
    [hasShape]="hasShape()"
    #waiting="interactionWaiting"
  >
    <p role="status">{{ waiting.shows() ?? 'nothing' }}</p>
    <p role="note">{{ waiting.progress() }}</p>
  </section>`,
})
class Page {
  readonly choice = input.required<WaitingChoice>();
  readonly loading = input.required<boolean>();
  readonly hasShape = input(true);
}
