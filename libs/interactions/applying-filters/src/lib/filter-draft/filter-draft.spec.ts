import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApplyingChoice } from '../applying-filters';
import { FilterDraft } from './filter-draft';

describe(FilterDraft, () => {
  it('searches once for several quick changes', async () => {
    const { user, applied } = await mountFilters('at-once');

    await user.click(getButton('Red'));
    await user.click(getButton('Blue'));
    expect(applied).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(300);
    expect(applied.mock.calls).toEqual([[{ color: 'blue', size: 'M' }]]);
  });

  it('does nothing when people change their mind in time', async () => {
    const { user, applied } = await mountFilters('at-once');

    await user.click(getButton('Red'));
    await user.click(getButton('Any'));
    await vi.advanceTimersByTimeAsync(1000);

    expect(applied).not.toHaveBeenCalled();
  });

  it('waits for the button', async () => {
    const { user, applied } = await mountFilters('with-a-button');

    await user.click(getButton('Red'));
    await vi.advanceTimersByTimeAsync(1000);
    expect(applied).not.toHaveBeenCalled();

    await user.click(getButton('Show results'));
    expect(applied.mock.calls).toEqual([[{ color: 'red', size: 'M' }]]);
  });

  it('says what to count while somebody is choosing', async () => {
    const { user } = await mountFilters('with-a-result-count');

    await user.click(getButton('Red'));
    await vi.advanceTimersByTimeAsync(50);

    expect(screen.getByText('Counting red')).toBeTruthy();
  });

  it('starts over when somebody goes back, or gives up', async () => {
    const { user, filters } = await mountFilters('with-a-button');
    await user.click(getButton('Red'));
    await vi.advanceTimersByTimeAsync(50);
    expect(readDraft()).toBe('red');

    filters.set({ color: 'green', size: 'M' });
    await vi.advanceTimersByTimeAsync(50);
    expect(readDraft()).toBe('green');

    await user.click(getButton('Red'));
    await user.click(getButton('Discard'));
    await vi.advanceTimersByTimeAsync(50);
    expect(readDraft()).toBe('green');
  });

  const getButton = (name: string) => screen.getByRole('button', { name });
  const readDraft = () => screen.getByRole('status').textContent;

  async function mountFilters(choice: ApplyingChoice) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const filters = signal<Filters>({ color: 'any', size: 'M' });
    const applied = vi.fn<(filters: Filters) => void>();
    TestBed.createComponent(FilterPanel, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('filters', filters),
        outputBinding('applied', applied),
      ],
    });
    await vi.advanceTimersByTimeAsync(50);
    const user = userEvent.setup({
      delay: null,
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    return { user, filters, applied };
  }
});

interface Filters {
  readonly color: string;
  readonly size: string;
}

@Component({
  selector: 'interaction-filter-panel',
  imports: [FilterDraft],
  template: `<form
    [interactionApplyingFilters]="filters()"
    [choice]="choice()"
    #draft="interactionApplyingFilters"
    (applied)="applied.emit($event)"
  >
    <output>{{ draft.draft().color }}</output>
    <button type="button" (click)="draft.change({ color: 'any' })">Any</button>
    <button type="button" (click)="draft.change({ color: 'red' })">Red</button>
    <button type="button" (click)="draft.change({ color: 'blue' })">
      Blue
    </button>
    @if (draft.toCount(); as toCount) {
      <p>Counting {{ toCount.color }}</p>
    }
    @if (draft.needsButton()) {
      <button>Show results</button>
    }
    <button type="reset">Discard</button>
  </form>`,
})
class FilterPanel {
  readonly choice = input.required<ApplyingChoice>();
  readonly filters = input.required<Filters>();
  readonly applied = output<Filters>();
}
