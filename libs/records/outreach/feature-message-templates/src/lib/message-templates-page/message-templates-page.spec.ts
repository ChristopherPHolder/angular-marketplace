import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { messageTemplateTitle } from '@marketplace/entities/message-template/model';
import {
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
  MessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { MessageTemplatesPage } from './message-templates-page';

describe(MessageTemplatesPage, () => {
  it('shows what there is', async () => {
    const one = messageTemplateMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMessageTemplateRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(MessageTemplateRepositoryFake).setMessageTemplates([one]);
    TestBed.createComponent(MessageTemplatesPage);

    expect(
      (await screen.findAllByText(messageTemplateTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
