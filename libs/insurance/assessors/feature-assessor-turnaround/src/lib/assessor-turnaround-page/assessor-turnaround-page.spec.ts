import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  AssessorsSeed,
  provideAssessorsFakes,
} from '@marketplace/insurance/assessors/testing';
import { AssessorTurnaroundPage } from '../assessor-turnaround-page/assessor-turnaround-page';

describe(AssessorTurnaroundPage, () => {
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

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Loss assessors/ })
      ).getAttribute('href'),
    ).toBe('/wheels/insurance/assessors');
  });

  function openPage(seed: AssessorsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAssessorsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(TaskRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AssessorTurnaroundPage);
    return fake;
  }
});
