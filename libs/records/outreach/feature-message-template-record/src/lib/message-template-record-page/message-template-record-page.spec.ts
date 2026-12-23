import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { messageTemplateTitle } from '@marketplace/entities/message-template/model';
import {
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
  MessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { MessageTemplateRecordPage } from './message-template-record-page';

describe(MessageTemplateRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = messageTemplateMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMessageTemplateRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(MessageTemplateRepositoryFake).setMessageTemplates([one]);
    TestBed.createComponent(MessageTemplateRecordPage);

    expect(
      (await screen.findAllByText(messageTemplateTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
