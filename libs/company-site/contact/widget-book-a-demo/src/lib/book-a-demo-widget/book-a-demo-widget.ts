import {
  Component,
  afterNextRender,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ContactDesk } from '@marketplace/company-site/contact/data-access';
import { demoDays } from '@marketplace/company-site/contact/util';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { toOptions } from '@marketplace/core/forms/util';
import {
  DatePipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookADemoOptions, readBookADemoOptions } from '../book-a-demo-options';

/** Somebody chooses a day and a time, and says what they want to see. */
@Component({
  selector: 'company-site-book-a-demo-widget',
  imports: [
    CompanyTextPipe,
    DatePipe,
    FormFlowView,
    FormSuccess,
    LoadingState,
    Part,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './book-a-demo-widget.html',
  styleUrl: './book-a-demo-widget.scss',
})
export class BookADemoWidget {
  private readonly widget = injectWidget<BookADemoOptions>();
  private readonly desk = inject(ContactDesk);

  protected readonly options = readBookADemoOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  /** The server may have made this page a while ago, so the browser says what day it is. */
  private readonly now = signal<Date | undefined>(undefined);
  protected readonly days = computed(() => {
    const now = this.now();
    return now && demoDays(this.options, now);
  });
  protected readonly day = linkedSignal(() => this.days()?.at(0));
  /** Another day has other times. */
  protected readonly time = linkedSignal<unknown, string | undefined>({
    source: this.day,
    computation: () => undefined,
  });
  protected readonly flow = injectFormFlow('company-site/contact/book-a-demo', [
    {
      name: 'About you',
      schema: {
        fields: [
          {
            name: 'name',
            label: 'Your name',
            type: 'text',
            required: true,
            autocomplete: 'name',
          },
          {
            name: 'email',
            label: 'Your email address',
            type: 'email',
            required: true,
            autocomplete: 'email',
          },
          {
            name: 'company',
            label: 'Your company',
            type: 'text',
            autocomplete: 'organization',
          },
          {
            name: 'topics',
            label: 'What do you want to see?',
            type: 'choices',
            options: toOptions(this.options.topics),
          },
        ],
      },
    },
  ]);

  constructor() {
    afterNextRender(() => this.now.set(new Date()));
  }

  protected send(): void {
    void this.flow.send(() =>
      this.desk.ask('book-a-demo', { ...this.flow.answers(), at: this.time() }),
    );
  }
}
