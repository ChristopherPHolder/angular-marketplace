import { Pipe, PipeTransform } from '@angular/core';
import { Task, taskTitle } from '@marketplace/entities/task/model';

/** What it is called: `{{ task | taskTitle }}`. Nothing while there is none. */
@Pipe({ name: 'taskTitle' })
export class TaskTitlePipe implements PipeTransform {
  transform(task: Task | null | undefined): string {
    return task ? taskTitle(task) : '';
  }
}
