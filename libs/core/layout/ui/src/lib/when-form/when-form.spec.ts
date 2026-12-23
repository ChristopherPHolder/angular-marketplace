import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Condition } from '@marketplace/core/configuration/util';
import { NamedChoice, WhenForm } from './when-form';

describe(WhenForm, () => {
  it('is for everybody until somebody chooses who sees it', async () => {
    const { when } = mountForm();
    const who = await screen.findByLabelText('Who sees it');
    expect(who).toHaveProperty('value', 'everybody');

    await userEvent.selectOptions(who, 'Companies only');
    expect(when()).toEqual({ signedIn: true, company: true });

    await userEvent.selectOptions(who, 'Visitors only');
    expect(when()).toEqual({ signedIn: false });

    await userEvent.selectOptions(who, 'Everybody');
    expect(when()).toBeUndefined();
  });

  it('is for groups of people and kinds of listing', async () => {
    const { when } = mountForm({
      audiences: [{ name: 'regulars', label: 'Regular buyers' }],
      listingTypes: [{ name: 'ticket', label: 'Ticket' }],
    });

    await userEvent.click(await screen.findByLabelText('Regular buyers'));
    await userEvent.click(screen.getByLabelText('Ticket'));
    expect(when()).toEqual({
      audiences: ['regulars'],
      listingTypes: ['ticket'],
    });

    await userEvent.click(screen.getByLabelText('Regular buyers'));
    expect(when()).toEqual({ listingTypes: ['ticket'] });
  });

  it('still names a group that is gone, so it can be taken away', async () => {
    const { when } = mountForm({ when: { audiences: ['long-gone'] } });

    await userEvent.click(await screen.findByLabelText('long-gone'));

    expect(when()).toBeUndefined();
  });

  it('starts and ends at a moment', async () => {
    const { when } = mountForm();

    fill(await screen.findByLabelText('From'), '2099-11-27T08:00');
    const from = new Date('2099-11-27T08:00').toISOString();
    expect(when()).toEqual({ from });
    expect(screen.getByLabelText('From')).toHaveProperty(
      'value',
      '2099-11-27T08:00',
    );

    fill(screen.getByLabelText('Until'), '2099-11-26T08:00');
    await screen.findByText(/ends before it starts/);
  });

  it('is for one half of a test', async () => {
    const { when } = mountForm({ when: { permission: 'listing.publish' } });
    const name = await screen.findByLabelText('Name of the test');

    await userEvent.type(name, 'calm-start');
    await userEvent.tab();
    await userEvent.selectOptions(
      screen.getByLabelText('Half of the visitors'),
      'Those who see something new',
    );

    expect(when()).toEqual({
      permission: 'listing.publish',
      experiment: { name: 'calm-start', group: 'b' },
    });
  });

  it('can only be read when it is locked', async () => {
    mountForm({ locked: true });

    expect(await screen.findByLabelText('Who sees it')).toHaveProperty(
      'disabled',
      true,
    );
  });
});

/** As a browser does it: every part that is typed, and once at the end. */
function fill(field: HTMLElement, value: string): void {
  fireEvent.input(field, { target: { value } });
  fireEvent.change(field);
  TestBed.tick();
}

function mountForm(
  start: {
    when?: Condition;
    audiences?: readonly NamedChoice[];
    listingTypes?: readonly NamedChoice[];
    locked?: boolean;
  } = {},
) {
  const when = signal(start.when);
  TestBed.createComponent(WhenForm, {
    bindings: [
      inputBinding('when', when),
      inputBinding('audiences', () => start.audiences ?? []),
      inputBinding('listingTypes', () => start.listingTypes ?? []),
      inputBinding('locked', () => start.locked ?? false),
      outputBinding('changed', (changed: Condition | undefined) =>
        when.set(changed),
      ),
    ],
  });
  return { when };
}
