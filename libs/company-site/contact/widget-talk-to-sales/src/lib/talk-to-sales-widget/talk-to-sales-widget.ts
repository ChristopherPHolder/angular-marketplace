import { Component, inject } from '@angular/core';
import { ContactDesk } from '@marketplace/company-site/contact/data-access';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { FormStep, toOptions } from '@marketplace/core/forms/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TalkToSalesOptions,
  readTalkToSalesOptions,
} from '../talk-to-sales-options';

const COMPANY: FormStep = {
  name: 'Your company',
  schema: {
    fields: [
      {
        name: 'company',
        label: 'Name of the company',
        type: 'text',
        required: true,
        autocomplete: 'organization',
      },
      {
        name: 'size',
        label: 'How much do you want to sell?',
        type: 'choice',
        required: true,
        options: toOptions([
          'Up to 100 things',
          'Up to 1,000 things',
          'Up to 10,000 things',
          'More than that',
        ]),
      },
      {
        name: 'site',
        label: 'Your site',
        type: 'link',
        autocomplete: 'url',
      },
    ],
  },
};

/** For companies that want more than a form can answer. Somebody calls them. */
@Component({
  selector: 'company-site-talk-to-sales-widget',
  imports: [CompanyTextPipe, FormFlowView, FormSuccess, Part],
  template: `<company-site-part [heading]="heading" [text]="options.text">
    @if (flow.isDone()) {
      <core-form-success
        [heading]="options.thanks | companyText"
        (again)="flow.startAgain()"
      />
    } @else {
      <core-form-flow
        [flow]="flow"
        submitLabel="Ask for a call"
        (sent)="send()"
      />
    }
  </company-site-part>`,
  styleUrl: './talk-to-sales-widget.scss',
})
export class TalkToSalesWidget {
  private readonly widget = injectWidget<TalkToSalesOptions>();
  private readonly desk = inject(ContactDesk);

  protected readonly options = readTalkToSalesOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly flow = injectFormFlow(
    'company-site/contact/talk-to-sales',
    [COMPANY, this.wishes(), YOU],
  );

  protected send(): void {
    void this.flow.send(() =>
      this.desk.ask('talk-to-sales', this.flow.answers()),
    );
  }

  private wishes(): FormStep {
    return {
      name: 'What you need',
      schema: {
        fields: [
          {
            name: 'needs',
            label: 'What is it about?',
            type: 'choices',
            options: toOptions(this.options.needs),
          },
          {
            name: 'message',
            label: 'What should we know before we call?',
            type: 'long-text',
            max: 1000,
          },
        ],
      },
    };
  }
}

const YOU: FormStep = {
  name: 'You',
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
        name: 'phone',
        label: 'The number we call',
        type: 'phone',
        required: true,
        autocomplete: 'tel',
      },
      {
        name: 'when',
        label: 'When is it best?',
        type: 'choice',
        options: toOptions(['In the morning', 'In the afternoon', 'Any time']),
      },
    ],
  },
};
