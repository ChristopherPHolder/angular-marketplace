import { Pipe, PipeTransform } from '@angular/core';
import { Course, courseTitle } from '@marketplace/entities/course/model';

/** What it is called: `{{ course | courseTitle }}`. Nothing while there is none. */
@Pipe({ name: 'courseTitle' })
export class CourseTitlePipe implements PipeTransform {
  transform(course: Course | null | undefined): string {
    return course ? courseTitle(course) : '';
  }
}
