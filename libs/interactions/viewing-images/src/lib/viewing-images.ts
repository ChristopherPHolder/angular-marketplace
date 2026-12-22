import { defineInteraction } from '@marketplace/core/interactions/util';

export const viewingImages = defineInteraction({
  name: 'viewing-images',
  choices: [
    'zoom-on-hover',
    'magnifier',
    'lightbox',
    'pinch',
    'swipe-down-to-close',
  ],
  standard: 'lightbox',
});

export type ViewingChoice = (typeof viewingImages.choices)[number];
