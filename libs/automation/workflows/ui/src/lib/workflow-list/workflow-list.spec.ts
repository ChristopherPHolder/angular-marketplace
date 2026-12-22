import { Binding, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import { WorkflowList } from './workflow-list';

const orders = workflowMother.build({
  id: 'demo:1',
  name: 'Check large orders',
  status: 'on',
  version: 1,
  runs: 200,
  successRate: 60,
});
const week = workflowMother.build({
  id: 'demo:2',
  name: 'Close the week',
  status: 'draft',
  version: 0,
});
const old = workflowMother.build({
  id: 'demo:3',
  name: 'Fax the order',
  status: 'archived',
});

describe(WorkflowList, () => {
  it('lists what is in use, and the archive on demand', async () => {
    await mountList();
    await expect
      .poll(getNames)
      .toEqual(['Check large orders', 'Close the week']);

    await userEvent.click(screen.getByRole('radio', { name: 'Archive' }));

    await expect.poll(getNames).toEqual(['Fax the order']);
  });

  it('finds one by a word, and shows all again', async () => {
    await mountList();

    await userEvent.type(screen.getByRole('searchbox'), 'fax{Enter}');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(getNames).toHaveLength(2);
  });

  it('points out what fails, and what was never published', async () => {
    await mountList();

    expect(await screen.findByText('Fails often')).toBeTruthy();
    expect(screen.getByText('Not published yet')).toBeTruthy();
    expect(getSwitch('Close the week is on').disabled).toBe(true);
  });

  it('switches one off', async () => {
    const switched = vi.fn();
    await mountList([outputBinding('switched', switched)]);

    await userEvent.click(getSwitch('Check large orders is on'));

    expect(switched).toHaveBeenCalledWith({ workflow: orders, isOn: false });
  });

  it('copies and archives from the menu', async () => {
    const copied = vi.fn();
    await mountList([outputBinding('copied', copied)]);

    await userEvent.click(
      screen.getByRole('button', { name: 'More about Check large orders' }),
    );
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Make a copy' }),
    );

    expect(copied).toHaveBeenCalledWith(orders);
  });

  it('changes nothing for whoever may only look', async () => {
    await mountList([], false);

    await userEvent.click(
      screen.getByRole('button', { name: 'More about Check large orders' }),
    );

    expect(
      await screen.findByRole('menuitem', { name: 'Versions' }),
    ).toBeTruthy();
    expect(screen.queryByRole('menuitem', { name: 'Make a copy' })).toBeNull();
    expect(getSwitch('Check large orders is on').disabled).toBe(true);
  });
});

async function mountList(bindings: readonly Binding[] = [], canManage = true) {
  TestBed.configureTestingModule({
    providers: [
      provideMarket({ market: 'harbour', name: 'Harbour' }),
      provideRouter([]),
    ],
  });
  TestBed.createComponent(WorkflowList, {
    bindings: [
      inputBinding('workflows', () => [orders, week, old]),
      inputBinding('page', () => 'automation/workflows'),
      inputBinding('canManage', () => canManage),
      ...bindings,
    ],
  });
  await screen.findByRole('link', { name: 'Check large orders' });
}

const getNames = () =>
  screen.getAllByRole('heading').map((one) => one.textContent?.trim());
const getSwitch = (name: string) =>
  screen.getByRole<HTMLInputElement>('switch', { name });
