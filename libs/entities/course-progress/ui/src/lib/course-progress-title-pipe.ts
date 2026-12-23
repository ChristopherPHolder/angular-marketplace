import { Pipe, PipeTransform } from '@angular/core';
import {
  CourseProgress,
  courseProgressTitle,
} from '@marketplace/entities/course-progress/model';

/** What it is called: `{{ courseProgress | courseProgressTitle }}`. Nothing while there is none. */
@Pipe({ name: 'courseProgressTitle' })
export class CourseProgressTitlePipe implements PipeTransform {
  transform(courseProgress: CourseProgress | null | undefined): string {
    return courseProgress ? courseProgressTitle(courseProgress) : '';
  }
}
