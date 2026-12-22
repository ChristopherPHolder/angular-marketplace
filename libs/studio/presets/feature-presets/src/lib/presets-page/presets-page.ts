import { Component, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import {
  PRESET_PARTS,
  PresetPart,
  PresetsStore,
} from '@marketplace/studio/presets/data-access';

const LABELS: Readonly<Record<PresetPart, string>> = {
  frame: 'The frame around every page',
  pages: 'How its pages are laid out',
  interactions: 'What happens when people click and swipe',
};

/** Whole looks to try on, and what to take over from them. */
@Component({
  selector: 'studio-presets-page',
  imports: [Checkbox, DraftEditor, PageHeading, PageLayout, Slot, TextPipe],
  templateUrl: './presets-page.html',
  styleUrl: './presets-page.scss',
})
export class PresetsPage {
  protected readonly editing = editSections(
    'studio.presets.manage',
    'frame',
    'frameOptions',
    'pages',
    'interactions',
  );
  protected readonly store = inject(PresetsStore);
  protected readonly parts = PRESET_PARTS.map((name) => ({
    name,
    label: LABELS[name],
  }));
  protected readonly toWords = toWords;

  constructor() {
    describePage(() => ({
      title: 'Presets',
      description:
        'A whole look at once: the frame, the most important pages and how they react. Your colors, words and listings stay.',
      isPrivate: true,
    }));
  }
}
