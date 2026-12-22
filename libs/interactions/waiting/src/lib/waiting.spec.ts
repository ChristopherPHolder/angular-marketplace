import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { calmLoading } from './calm-loading';
import { estimateProgress, indicatorFor } from './waiting';

describe(indicatorFor, () => {
  it('shows only what is possible here', () => {
    const picture = { hasShape: true, hasPreview: true };

    expect(indicatorFor('blurred-preview', picture)).toBe('blurred-preview');
    expect(indicatorFor('blurred-preview', { hasShape: true })).toBe(
      'skeleton',
    );
    expect(indicatorFor('skeleton', { hasShape: false })).toBe('spinner');
    expect(indicatorFor('progress-bar', { hasShape: false })).toBe(
      'progress-bar',
    );
  });
});

describe(estimateProgress, () => {
  it('always moves on and never arrives', () => {
    expect(estimateProgress(0, 1000)).toBe(0);
    expect(estimateProgress(1000, 1000)).toBeCloseTo(0.82, 2);
    expect(estimateProgress(60_000, 1000)).toBeLessThanOrEqual(0.95);
  });
});

describe(calmLoading, () => {
  it('shows nothing for a quick answer', async () => {
    const { loading } = await mountPage();

    loading.set(true);
    await vi.advanceTimersByTimeAsync(150);
    loading.set(false);
    await vi.advanceTimersByTimeAsync(1000);

    expect(readHistory()).toEqual(['ready']);
  });

  it('stays for a moment once it shows', async () => {
    const { loading } = await mountPage();
    loading.set(true);
    await vi.advanceTimersByTimeAsync(300);
    expect(readPage()).toBe('loading');

    loading.set(false);
    await vi.advanceTimersByTimeAsync(200);
    expect(readPage()).toBe('loading');

    await vi.advanceTimersByTimeAsync(200);
    expect(readPage()).toBe('ready');
  });

  it('does not blink when the next thing loads right away', async () => {
    const { loading } = await mountPage();
    loading.set(true);
    await vi.advanceTimersByTimeAsync(300);

    loading.set(false);
    await vi.advanceTimersByTimeAsync(50);
    loading.set(true);
    await vi.advanceTimersByTimeAsync(2000);

    expect(readHistory()).toEqual(['ready', 'loading']);
  });

  const readPage = () => screen.getByRole('status').textContent;
  let history: (string | null)[];
  const readHistory = () => history;

  async function mountPage() {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const loading = signal(false);
    TestBed.createComponent(Page, {
      bindings: [inputBinding('loading', loading)],
    });
    await vi.advanceTimersByTimeAsync(20);
    history = [readPage()];
    const observer = new MutationObserver(() => history.push(readPage()));
    observer.observe(screen.getByRole('status'), {
      characterData: true,
      subtree: true,
    });
    onTestFinished(() => observer.disconnect());
    return { loading };
  }
});

@Component({
  selector: 'interaction-page',
  template: `<p role="status">{{ visible() ? 'loading' : 'ready' }}</p>`,
})
class Page {
  readonly loading = input.required<boolean>();
  protected readonly visible = calmLoading(this.loading);
}
