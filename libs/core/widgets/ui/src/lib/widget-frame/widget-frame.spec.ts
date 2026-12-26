import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { WidgetFrame } from './widget-frame';

describe(WidgetFrame, () => {
  it('keeps the place of its content while that loads', async () => {
    mount({ hasValue: () => false });

    expect(await screen.findByText('Loading')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Three tours')).toBeNull();
  });

  it('draws the content below its heading once it is there', async () => {
    mount({});

    expect(await screen.findByText('Three tours')).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('heading', { name: 'Today' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('offers to try again when that failed', async () => {
    const { reload } = mount({ hasValue: () => false, error: () => 'broken' });

    expect(await screen.findByText('No tours for now')).toBeInstanceOf(
      HTMLElement,
    );
    await userEvent.click(screen.getByRole('button'));

    expect(reload).toHaveBeenCalledOnce();
  });

  it('says that there is nothing, or hides, as the market likes', async () => {
    const { element, whenEmpty } = mount({}, { isEmpty: true });
    expect(await screen.findByText('No tours today')).toBeInstanceOf(
      HTMLElement,
    );

    whenEmpty.set('hide');

    await expect
      .poll(() => element.querySelector('core-widget-frame[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says what is missing on a page that isn’t about anything', async () => {
    mount({ hasValue: () => false }, { isMissing: true });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });
});

function mount(
  changes: Partial<{ hasValue(): boolean; error(): unknown }>,
  { isEmpty = false, isMissing = false } = {},
) {
  const reload = vi.fn();
  const whenEmpty = signal<'hide' | 'say'>('say');

  @Component({
    selector: 'core-tours',
    imports: [WidgetFrame],
    template: `
      <core-widget-frame
        [of]="tours"
        heading="Today"
        [isEmpty]="isEmpty"
        [isMissing]="isMissing"
        [whenEmpty]="whenEmpty()"
        empty="No tours today"
        failure="No tours for now"
      >
        <ng-template>Three tours</ng-template>
      </core-widget-frame>
    `,
  })
  class Tours {
    readonly tours = {
      hasValue: () => true,
      error: (): unknown => undefined,
      reload,
      ...changes,
    };
    readonly isEmpty = isEmpty;
    readonly isMissing = isMissing;
    readonly whenEmpty = whenEmpty;
  }

  const { nativeElement } = TestBed.createComponent(Tours);
  return { element: nativeElement as HTMLElement, reload, whenEmpty };
}
