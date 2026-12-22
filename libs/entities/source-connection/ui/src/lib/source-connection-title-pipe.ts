import { Pipe, PipeTransform } from '@angular/core';
import {
  SourceConnection,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';

/** What it is called: `{{ sourceConnection | sourceConnectionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'sourceConnectionTitle' })
export class SourceConnectionTitlePipe implements PipeTransform {
  transform(sourceConnection: SourceConnection | null | undefined): string {
    return sourceConnection ? sourceConnectionTitle(sourceConnection) : '';
  }
}
