import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { TimelineItem } from '../timeline-item/timeline-item';
import { Timeline } from './timeline';

describe(Timeline, () => {
  it('is a list of what happened, in order', async () => {
    mountTimeline();

    await expect.poll(getHeadings).toEqual(['Paid', 'Shipped', 'Delivered']);
  });

  it('says where things are now', async () => {
    mountTimeline();

    await expect
      .poll(() => findItem('Shipped')?.getAttribute('aria-current'))
      .toBe('step');
    expect(findItem('Paid')?.getAttribute('aria-current')).toBeNull();
    expect(findItem('Shipped')?.textContent).toContain('On its way');
  });

  it('gives the time in a form machines understand', async () => {
    mountTimeline();

    const time = await screen.findByText('Tuesday, 14:30');

    expect(time.getAttribute('datetime')).toBe('2027-03-02T14:30');
  });

  it('shows an own icon instead of the check mark', async () => {
    mountTimeline();

    const icon = await screen.findByText('€');
    await expect.poll(getHeadings).toContain('Paid');

    expect(icon.parentElement?.children).toHaveLength(1);
  });
});

@Component({
  imports: [Timeline, TimelineItem],
  template: `
    <ds-timeline label="Your order">
      <ds-timeline-item
        heading="Paid"
        time="Tuesday, 14:30"
        dateTime="2027-03-02T14:30"
      >
        <span slot="icon">€</span>
      </ds-timeline-item>
      <ds-timeline-item
        heading="Shipped"
        state="current"
        stateLabel="On its way"
      />
      <ds-timeline-item heading="Delivered" state="upcoming" />
    </ds-timeline>
  `,
})
class TimelineHost {}

function mountTimeline() {
  TestBed.createComponent(TimelineHost);
}

function getItems() {
  const list = screen.getByRole('list', { name: 'Your order' });
  return within(list).getAllByRole('listitem');
}

function getHeadings() {
  return getItems().map((item) =>
    item.querySelector('p')?.firstChild?.textContent?.trim(),
  );
}

function findItem(heading: string) {
  return getItems().find((item) => item.textContent?.includes(heading));
}
