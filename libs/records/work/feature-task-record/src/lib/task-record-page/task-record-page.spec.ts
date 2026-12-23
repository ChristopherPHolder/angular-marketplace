import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  taskMother,
  provideTaskRepositoryFake,
  TaskRepositoryFake,
} from '@marketplace/entities/task/testing';
import { TaskRecordPage } from './task-record-page';

describe(TaskRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = taskMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTaskRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(TaskRepositoryFake).setTasks([one]);
    TestBed.createComponent(TaskRecordPage);

    expect((await screen.findAllByText(taskTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
