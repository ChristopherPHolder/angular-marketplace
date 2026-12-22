import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { LeaveQuestion } from './leave-question';

describe(LeaveQuestion, () => {
  it.each([
    ['Leave', true],
    ['Keep working', false],
  ])('%s', async (name, leaves) => {
    TestBed.createComponent(LeaveQuestion);
    const work = TestBed.inject(UnsavedWork);
    TestBed.runInInjectionContext(() => work.watch(() => true));

    const answer = work.mayLeave();
    await userEvent.click(await screen.findByRole('button', { name }));

    expect(await answer).toBe(leaves);
    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
  });
});
