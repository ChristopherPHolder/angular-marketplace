import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { TimePipe } from './time-pipe';

describe(TimePipe, () => {
  it('writes a time alone, or with its day', async () => {
    TestBed.createComponent(Doors);

    await expect
      .poll(() =>
        screen.getByRole('article').textContent?.replace(/\s/g, ' ').trim(),
      )
      .toBe('7:30 PM|Fri, Jan 8, 7:30 PM|');
  });

  @Component({
    imports: [TimePipe],
    template: `<article>
      {{ at | time }}|{{ at | time: 'with-day' }}|{{ undefined | time }}
    </article>`,
    preserveWhitespaces: false,
  })
  class Doors {
    readonly at = '2027-01-08T19:30:00Z';
  }
});
