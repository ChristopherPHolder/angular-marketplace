import { pagesOf } from '@marketplace/core/kinds/feature';
import { AssistantStore } from '@marketplace/communication/assistant/data-access';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';

/** Quick answers by a machine. */
export const routes = pagesOf(
  {
    domain: 'communication/assistant',
    store: AssistantStore,
    views: CONVERSATION_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'assistant',
      title: 'Assistant',
      intro:
        'It knows your orders and our rules. A person takes over whenever you say so.',
      notes: [
        {
          heading: 'Try this',
          text: '“Where is my parcel?” or “I want to send something back.”',
        },
      ],
    },
  ],
);
