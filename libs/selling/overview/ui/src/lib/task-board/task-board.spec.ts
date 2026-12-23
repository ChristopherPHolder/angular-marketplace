import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { openTasks } from '@marketplace/selling/overview/util';
import { TaskBoard } from './task-board';

describe(TaskBoard, () => {
  it('says how many, of what, and why it can’t wait', () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'wheels' })],
    });

    TestBed.createComponent(TaskBoard, {
      bindings: [inputBinding('tasks', () => openTasks({ return: 2 }))],
    }).detectChanges();

    const link = screen.getByRole('link', {
      name: /2.*Returns to answer.*three days/,
    });
    expect(link.getAttribute('href')).toBe(
      '/wheels/selling/returns-received?stage=answer',
    );
  });
});
