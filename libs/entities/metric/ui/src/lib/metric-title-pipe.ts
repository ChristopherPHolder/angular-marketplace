import { Pipe, PipeTransform } from '@angular/core';
import { Metric, metricTitle } from '@marketplace/entities/metric/model';

/** What it is called: `{{ metric | metricTitle }}`. Nothing while there is none. */
@Pipe({ name: 'metricTitle' })
export class MetricTitlePipe implements PipeTransform {
  transform(metric: Metric | null | undefined): string {
    return metric ? metricTitle(metric) : '';
  }
}
