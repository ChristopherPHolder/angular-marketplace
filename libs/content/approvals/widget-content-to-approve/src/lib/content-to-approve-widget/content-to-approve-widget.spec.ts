import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApprovalsSeed,
  provideApprovalsFakes,
} from '@marketplace/content/approvals/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { ContentToApproveWidget } from '../content-to-approve-widget/content-to-approve-widget';

describe(ContentToApproveWidget, () => {
  it('shows no more than the market wants', async () => {
    mountContentToApprove({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(taskMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountContentToApprove({ label: 'In a tab' });

    await screen.findAllByText(taskMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'To approve' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountContentToApprove({
      seed: { tasks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits for approval');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountContentToApprove({ seed: { tasks: [] } });

    const words = await screen.findByText('Nothing waits for approval');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountContentToApprove({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountContentToApprove();

    expect(
      (await screen.findAllByText(taskMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountContentToApprove({
    seed = { tasks: taskMother.list(4, { status: 'waiting' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ApprovalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApprovalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ContentToApproveWidget);
    return repository;
  }
});
