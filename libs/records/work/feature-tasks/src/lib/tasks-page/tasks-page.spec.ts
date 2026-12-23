import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  taskMother,
  provideTaskRepositoryFake,
  TaskRepositoryFake,
} from '@marketplace/entities/task/testing';
import { TasksPage } from './tasks-page';

describe(TasksPage, () => {
  it('shows what there is', async () => {
    const one = taskMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTaskRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(TaskRepositoryFake).setTasks([one]);
    TestBed.createComponent(TasksPage);

    expect((await screen.findAllByText(taskTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
