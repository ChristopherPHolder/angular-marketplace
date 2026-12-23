import { Pipe, PipeTransform } from '@angular/core';
import { Project, projectTitle } from '@marketplace/entities/project/model';

/** What it is called: `{{ project | projectTitle }}`. Nothing while there is none. */
@Pipe({ name: 'projectTitle' })
export class ProjectTitlePipe implements PipeTransform {
  transform(project: Project | null | undefined): string {
    return project ? projectTitle(project) : '';
  }
}
