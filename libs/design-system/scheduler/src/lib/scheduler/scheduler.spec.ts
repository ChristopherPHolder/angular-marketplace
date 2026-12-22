import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SchedulerEntry } from './schedule';
import { Scheduler, SchedulerMove } from './scheduler';

describe(Scheduler, () => {
  it('lists what happens where, in the order of the day', async () => {
    await mountDay();

    expect(namesIn('Hall')).toEqual([
      'Yoga, Hall, 09:00 to 10:00',
      'Choir, Hall, 11:00 to 12:30',
    ]);
    expect(
      within(screen.getByRole('region', { name: 'Studio' })).getByText(
        'Nothing planned',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('moves an entry with the keyboard and says where it is', async () => {
    const { page } = await mountDay();
    entry(/^Yoga/).focus();

    await userEvent.keyboard(' {ArrowDown}{ArrowRight}');

    expect(
      await screen.findByText('Yoga, Studio, 09:15 to 10:15'),
    ).toBeInstanceOf(HTMLElement);
    expect(page.moves).toEqual([]);
    await expect.poll(() => document.activeElement).toBe(entry(/^Yoga/));

    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift} ');

    expect(page.moves).toEqual([
      { id: 'yoga', column: 'studio', start: 555, end: 630 },
    ]);
  });

  it('puts it back with Escape', async () => {
    const { page } = await mountDay();
    entry(/^Yoga/).focus();

    await userEvent.keyboard(' {ArrowRight}{Escape}');

    await expect.poll(() => namesIn('Hall')).toHaveLength(2);
    expect(page.moves).toEqual([]);
  });

  it('is dragged to another time and column, which isn’t opening it', async () => {
    const { page } = await mountDay();
    const yoga = entry(/^Yoga/);

    fireEvent.pointerDown(yoga, { button: 0, clientX: 50, clientY: 70 });
    fireEvent.pointerMove(yoga, { clientX: 150, clientY: 129 });
    fireEvent.pointerUp(yoga);
    fireEvent.click(yoga);

    expect(page.moves).toEqual([
      { id: 'yoga', column: 'studio', start: 600, end: 660 },
    ]);
    expect(page.chosen).toEqual([]);
  });

  it('opens an entry, also one that can’t be moved', async () => {
    const { page } = await mountDay();
    entry(/^Choir/).focus();

    await userEvent.keyboard(' {ArrowDown} {Enter}');

    expect(page.moves).toEqual([]);
    expect(page.chosen).toEqual(['choir']);
  });

  it('says where somebody pressed on nothing', async () => {
    const { page } = await mountDay();
    const [hall] = screen.getAllByRole('list');

    fireEvent.click(hall, { clientX: 50, clientY: 400 });

    expect(page.picked).toEqual([{ column: 'hall', start: 870 }]);
  });
});

const entry = (name: RegExp) => screen.getByRole('button', { name });
const namesIn = (column: string) =>
  within(screen.getByRole('region', { name: column }))
    .queryAllByRole('button')
    .map((button) => button.ariaLabel ?? button.getAttribute('aria-label'));

/** Two columns of 100 by 720 pixels, so a minute is a pixel high. */
async function mountDay() {
  const measure = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () {
    const isStudio = !!this.closest('section:nth-of-type(2)');
    return new DOMRect(isStudio ? 100 : 0, 0, 100, 720);
  };
  onTestFinished(() => {
    Element.prototype.getBoundingClientRect = measure;
  });
  const { componentInstance: page } = TestBed.createComponent(DayPlan);
  await screen.findByRole('button', { name: /^Yoga/ });
  // jsdom reads the styles for a list, and there nothing can be dragged.
  document
    .querySelectorAll<HTMLElement>('li')
    .forEach((item) => (item.style.position = 'absolute'));
  return { page };
}

@Component({
  imports: [Scheduler],
  template: `<ds-scheduler
    label="Tuesday"
    emptyText="Nothing planned"
    [columns]="[
      { id: 'hall', label: 'Hall' },
      { id: 'studio', label: 'Studio' },
    ]"
    [entries]="entries()"
    [placeText]="placeText"
    (moved)="moves.push($event)"
    (chosen)="chosen.push($event.id)"
    (picked)="picked.push($event)"
  >
    <ng-template let-entry>{{ entry.label }}</ng-template>
  </ds-scheduler>`,
})
class DayPlan {
  readonly entries = signal<readonly SchedulerEntry[]>([
    {
      id: 'choir',
      label: 'Choir',
      column: 'hall',
      start: 660,
      end: 750,
      locked: true,
    },
    { id: 'yoga', label: 'Yoga', column: 'hall', start: 540, end: 600 },
  ]);
  readonly moves: SchedulerMove[] = [];
  readonly chosen: string[] = [];
  readonly picked: unknown[] = [];
  readonly placeText = (
    { label }: SchedulerEntry,
    column: string,
    start: string,
    end: string,
  ) => `${label}, ${column}, ${start} to ${end}`;
}
