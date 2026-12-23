import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { TaskStatus, taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { provideCorrectiveActionsFakes } from '@marketplace/quality/corrective-actions/testing';
import { CorrectiveActionPage } from '../corrective-action-page/corrective-action-page';

describe(CorrectiveActionPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(taskTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(taskTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(taskTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'open' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Start on it' }),
    );

    await expect
      .poll(() => fake.getTasks())
      .toMatchObject([{ status: 'doing' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Due')).length).toBeGreaterThan(0);
  });

  const ONE = taskMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: TaskStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCorrectiveActionsFakes({ tasks: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(TaskRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CorrectiveActionPage);
    return fake;
  }
});
