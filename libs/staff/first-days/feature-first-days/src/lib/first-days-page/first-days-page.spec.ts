import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  FirstDaysSeed,
  provideFirstDaysFakes,
} from '@marketplace/staff/first-days/testing';
import { FirstDaysPage } from '../first-days-page/first-days-page';

describe(FirstDaysPage, () => {
  it('shows the newest', async () => {
    openPage({ tasks: [taskMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          taskTitle(taskMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ tasks: taskMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ tasks: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(taskTitle(taskMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'For the first morning' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: FirstDaysSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideFirstDaysFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(TaskRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FirstDaysPage);
    return fake;
  }
});
